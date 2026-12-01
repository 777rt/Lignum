import { expect, test, type Page, type Response } from '@playwright/test';

const BASE_PATH = process.env.BASE_PATH ?? '/';
const BASE_PREFIX = BASE_PATH === '/' ? '' : `/${BASE_PATH.replace(/^\/+|\/+$/g, '')}`;
const WHATSAPP_NUMBER = '56995820797';
const PHONE_LABEL = '+56 9 9582 0797';
const PHONE_HREF = 'tel:+56995820797';

const SERVICE_SLUGS = [
  'mantencion-de-areas-verdes-y-jardines',
  'desmalezado',
  'paisajismo',
  'podas',
  'tala-de-arboles',
] as const;

const ROUTES = [
  { path: '/', label: 'Inicio' },
  { path: '/servicios', label: 'Servicios' },
  ...SERVICE_SLUGS.map((slug) => ({
    path: `/servicios/${slug}`,
    label: `Servicio ${slug}`,
  })),
  { path: '/trabajos', label: 'Trabajos' },
  { path: '/nosotros', label: 'Nosotros' },
  { path: '/blog', label: 'Blog' },
  { path: '/contacto', label: 'Contacto' },
  { path: '/privacidad', label: 'Privacidad' },
  { path: '/404', label: '404' },
] as const;

const VIEWPORTS = [
  { label: 'móvil', width: 390, height: 844 },
  { label: 'tablet', width: 768, height: 1024 },
  { label: 'escritorio', width: 1440, height: 900 },
] as const;

type Diagnostics = {
  pageErrors: string[];
  consoleErrors: string[];
  failedResources: string[];
};

function routeTarget(path: string): string {
  // Con trailingSlash: 'always', las rutas de página terminan en /
  const withSlash = path === '/' ? '/' : `${path}/`;
  return `${BASE_PREFIX}${withSlash}`;
}

async function openRoute(
  page: Page,
  path: string
): Promise<{ response: Response | null; diagnostics: Diagnostics }> {
  const target = routeTarget(path);
  const diagnostics: Diagnostics = {
    pageErrors: [],
    consoleErrors: [],
    failedResources: [],
  };

  page.on('pageerror', (error) => diagnostics.pageErrors.push(error.message));
  page.on('console', (message) => {
    if (message.type() === 'error') diagnostics.consoleErrors.push(message.text());
  });
  page.on('response', (response) => {
    const url = new URL(response.url());
    const isLocal =
      BASE_PREFIX === '' ||
      url.pathname === BASE_PREFIX ||
      url.pathname.startsWith(`${BASE_PREFIX}/`);
    if (!isLocal || response.status() < 400) return;
    const local404 = `${BASE_PREFIX}/404`;
    if (path === '/404' && url.pathname === local404 && response.request().isNavigationRequest()) {
      return;
    }
    diagnostics.failedResources.push(`${response.status()} ${url.pathname}`);
  });

  const response = await page.goto(target, { waitUntil: 'load' });
  return { response, diagnostics };
}

async function scrollThroughPage(page: Page): Promise<void> {
  await page.evaluate(async () => {
    const step = 600;
    const height = document.body.scrollHeight;
    for (let y = 0; y <= height; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 40));
    }
    window.scrollTo(0, 0);
  });
}

function parseHref(href: string): URL | null {
  try {
    return new URL(href, `http://playwright.local${BASE_PREFIX}/`);
  } catch {
    return null;
  }
}

for (const route of ROUTES) {
  test.describe(route.label, () => {
    test('carga, título y contenido principal', async ({ page }) => {
      const { response, diagnostics } = await openRoute(page, route.path);

      expect(response).not.toBeNull();
      if (route.path === '/404') {
        expect([200, 404]).toContain(response?.status());
      } else {
        expect(response?.status()).toBe(200);
      }
      await expect(page).toHaveURL(
        new RegExp(`${BASE_PREFIX}${route.path === '/' ? '/?' : `${route.path}/`}`)
      );

      const title = (await page.title()).trim();
      expect(title.length).toBeGreaterThan(0);
      expect(title).not.toContain('(PLACEHOLDER)');

      const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
      expect(ogImage, 'og:image debe usar el base path').toContain(`${BASE_PREFIX}/og-image.jpg`);

      const mainText = (await page.locator('main#contenido').innerText()).trim();
      expect(mainText.length).toBeGreaterThan(20);
      expect((await page.content()).length).toBeGreaterThan(1000);

      expect(diagnostics.pageErrors).toEqual([]);
      expect(diagnostics.consoleErrors).toEqual([]);
      expect(diagnostics.failedResources).toEqual([]);
    });

    test('enlaces internos y externos', async ({ page, request, baseURL }) => {
      await openRoute(page, route.path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? ''));

      const internal = new Set<string>();
      const invalidExternal: string[] = [];
      const invalidBase: string[] = [];

      for (const href of hrefs) {
        if (
          !href ||
          href.startsWith('#') ||
          href.startsWith('mailto:') ||
          href.startsWith('tel:')
        ) {
          continue;
        }
        const url = parseHref(href);
        if (!url) {
          invalidExternal.push(href);
          continue;
        }
        if (url.origin === 'http://playwright.local') {
          const respectsBase =
            BASE_PREFIX === '' ||
            url.pathname === BASE_PREFIX ||
            url.pathname.startsWith(`${BASE_PREFIX}/`);
          if (!respectsBase) invalidBase.push(href);
          else internal.add(`${url.pathname}${url.search}`);
          continue;
        }
        if (url.protocol !== 'http:' && url.protocol !== 'https:') invalidExternal.push(href);
        else if (!url.hostname) invalidExternal.push(href);
      }

      expect(invalidBase, `Enlaces que no respetan ${BASE_PREFIX}`).toEqual([]);
      expect(invalidExternal, 'Enlaces con destino no válido').toEqual([]);
      expect(internal.size).toBeGreaterThan(0);

      const origin = baseURL ?? `http://127.0.0.1:4331${BASE_PREFIX}`;
      for (const href of internal) {
        const url = new URL(href, origin).toString();
        const response = await request.get(url);
        expect(response.ok(), `Destino interno roto: ${href}`).toBeTruthy();
      }
    });

    test('CTA de WhatsApp', async ({ page }) => {
      await openRoute(page, route.path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? ''));
      const whatsappLinks = hrefs
        .map(parseHref)
        .filter((url): url is URL => url !== null && url.hostname === 'wa.me');

      expect(whatsappLinks.length).toBeGreaterThan(0);

      for (const url of new Set(whatsappLinks.map((link) => link.toString()))) {
        const parsed = new URL(url);
        expect(parsed.protocol).toBe('https:');
        expect(parsed.hostname).toBe('wa.me');
        expect(parsed.pathname).toBe(`/${WHATSAPP_NUMBER}`);
        expect((parsed.searchParams.get('text') ?? '').trim().length).toBeGreaterThan(0);
      }

      const phoneLinks = hrefs.filter((href) => href.startsWith('tel:'));
      expect(phoneLinks.length).toBeGreaterThan(0);
      for (const href of new Set(phoneLinks)) {
        expect(href).toBe(PHONE_HREF);
      }
      await expect(page.locator(`a[href="${PHONE_HREF}"]:visible`).first()).toBeVisible();
      expect(await page.getByText(PHONE_LABEL).count()).toBeGreaterThan(0);

      const content = await page.content();
      expect(content).not.toMatch(/5690{8}/);
      expect(content).not.toMatch(/\+56 9 0{4} 0{4}/);
    });

    test('imágenes y vídeos', async ({ page, request, baseURL }) => {
      await openRoute(page, route.path);
      await scrollThroughPage(page);
      await page.locator('img[loading="lazy"]').evaluateAll((elements) => {
        elements.forEach((element) => {
          (element as HTMLImageElement).loading = 'eager';
        });
      });
      await page.waitForFunction(
        () =>
          Array.from(document.images).every((image) => image.complete || image.naturalWidth > 0),
        null,
        { timeout: 30_000 }
      );

      const images = await page.locator('img').evaluateAll((elements) =>
        elements.map((element) => {
          const image = element as HTMLImageElement;
          const style = getComputedStyle(image);
          const rect = image.getBoundingClientRect();
          return {
            src: image.currentSrc || image.src,
            complete: image.complete,
            visible:
              style.display !== 'none' &&
              style.visibility !== 'hidden' &&
              rect.width > 0 &&
              rect.height > 0,
            naturalWidth: image.naturalWidth,
            width: image.getAttribute('width'),
            height: image.getAttribute('height'),
          };
        })
      );

      const brokenImages = images
        .filter((image) => image.visible && (!image.complete || image.naturalWidth === 0))
        .map((image) => image.src);
      expect(brokenImages, 'Imágenes que no cargan').toEqual([]);

      const origin = baseURL ?? `http://127.0.0.1:4331${BASE_PREFIX}`;
      const wrongBaseImages = images
        .filter((image) => {
          const url = new URL(image.src, origin);
          return (
            BASE_PREFIX !== '' &&
            url.pathname !== BASE_PREFIX &&
            !url.pathname.startsWith(`${BASE_PREFIX}/`)
          );
        })
        .map((image) => image.src);
      expect(wrongBaseImages, 'Imágenes locales fuera del base path').toEqual([]);

      const missingSize = images.filter((image) => !image.width || !image.height).length;
      if (missingSize > 0) {
        test.info().annotations.push({
          type: 'image-dimensions',
          description: `${route.path}: ${missingSize} imagen(es) sin atributos width/height.`,
        });
      }

      const videos = await page.locator('video').evaluateAll((elements) =>
        elements.map((element) => {
          const video = element as HTMLVideoElement;
          return {
            error: video.error?.message ?? null,
            poster: video.poster,
            sources: Array.from(video.querySelectorAll('source')).map((source) => source.src),
          };
        })
      );

      for (const video of videos) {
        expect(video.error, 'El vídeo reportó un error de carga').toBeNull();
        expect(video.sources.length).toBeGreaterThan(0);
        for (const source of video.sources) {
          const url = new URL(source, origin);
          expect(
            url.pathname.startsWith(`${BASE_PREFIX}/`),
            `Vídeo fuera de ${BASE_PREFIX}`
          ).toBeTruthy();
          const response = await request.head(url.toString());
          expect(response.ok(), `Recurso de vídeo no disponible: ${source}`).toBeTruthy();
        }
        if (video.poster) {
          const posterUrl = new URL(video.poster, origin);
          expect(posterUrl.pathname.startsWith(`${BASE_PREFIX}/`)).toBeTruthy();
          const response = await request.head(posterUrl.toString());
          expect(response.ok(), `Póster no disponible: ${video.poster}`).toBeTruthy();
        }
      }
    });

    test('responsive', async ({ page }) => {
      await openRoute(page, route.path);
      const isServiceDetail = /\/servicios\/[^/]+\/?$/.test(new URL(page.url()).pathname);

      for (const viewport of VIEWPORTS) {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        const expectedMedia = {
          width: viewport.width,
          sm: viewport.width >= 640,
          md: viewport.width >= 768,
          lg: viewport.width >= 1024,
        };
        await page.waitForFunction(
          (expected: { width: number; sm: boolean; md: boolean; lg: boolean }) =>
            document.documentElement.clientWidth === expected.width &&
            window.matchMedia('(min-width: 640px)').matches === expected.sm &&
            window.matchMedia('(min-width: 768px)').matches === expected.md &&
            window.matchMedia('(min-width: 1024px)').matches === expected.lg,
          expectedMedia,
          { timeout: 10_000 }
        );

        if (isServiceDetail) {
          const expectedFontSize =
            viewport.width >= 1024
              ? 60
              : viewport.width >= 768
                ? 48
                : viewport.width >= 640
                  ? 36
                  : 30;
          await page.waitForFunction(
            (expected: { width: number; fontSize: number }) => {
              const heading = document.querySelector('main h1');
              return (
                document.documentElement.clientWidth === expected.width &&
                !!heading &&
                Math.round(parseFloat(getComputedStyle(heading).fontSize)) === expected.fontSize
              );
            },
            { width: viewport.width, fontSize: expectedFontSize },
            { timeout: 10_000 }
          );
        }

        await expect(page.locator('main#contenido')).toBeVisible();
        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Scroll horizontal inesperado en ${viewport.label} (${viewport.width}x${viewport.height})`
        ).toBeLessThanOrEqual(overflow.clientWidth + 1);

        await expect(page.locator('header[data-navbar] nav')).toBeVisible();
        if (viewport.width < 1024) {
          const burger = page.locator('[data-menu-button]');
          await expect(burger).toBeVisible();
          await burger.click();
          await expect(page.locator('#menu-movil')).toBeVisible();
          await expect(page.locator('#menu-movil [data-menu-link]').first()).toBeVisible();
          if (route.path !== '/404' && route.path !== '/blog' && route.path !== '/privacidad') {
            await expect(page.locator('#menu-movil [aria-current="page"]')).toHaveCount(1);
          }
          await page.keyboard.press('Escape');
          await expect(page.locator('#menu-movil')).toBeHidden();
          await expect(burger).toBeFocused();
        } else {
          const navLinks = page.locator('[data-nav-link]');
          expect(await navLinks.count()).toBeGreaterThan(0);
          await expect(navLinks.first()).toBeVisible();
        }

        await expect(page.getByRole('link', { name: /whatsapp/i }).first()).toBeVisible();
        const floatingWhatsApp = page.getByRole('link', {
          name: 'Solicitar cotización por WhatsApp',
        });
        await expect(floatingWhatsApp).toHaveClass(/safe-area-inset-bottom/);
      }
    });

    test('accesibilidad básica', async ({ page }) => {
      await openRoute(page, route.path);

      const lang = (await page.locator('html').getAttribute('lang'))?.trim();
      expect(lang).toBeTruthy();
      await expect(page.locator('h1')).toHaveCount(1);

      const imagesWithoutAlt = await page
        .locator('img')
        .evaluateAll((elements) =>
          elements
            .filter((element) => element.getAttribute('alt') === null)
            .map(
              (element) =>
                (element as HTMLImageElement).currentSrc || (element as HTMLImageElement).src
            )
        );
      expect(imagesWithoutAlt, 'Imágenes sin texto alternativo').toEqual([]);

      const unnamedControls = await page.locator('a, button').evaluateAll((elements) =>
        elements
          .filter((element) => {
            const control = element as HTMLElement;
            const text = (control.textContent ?? '').trim();
            return !text && !control.getAttribute('aria-label') && !control.getAttribute('title');
          })
          .map((element) => (element as HTMLElement).outerHTML.slice(0, 120))
      );
      expect(unnamedControls, 'Controles sin nombre accesible').toEqual([]);

      const instagram = page.getByRole('link', { name: 'Instagram de Lignum' });
      await expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/lignum_ltda');
      await expect(instagram).toHaveAttribute('target', '_blank');
      await expect(instagram).toHaveAttribute('rel', 'noopener noreferrer');

      if (route.path === '/contacto') {
        await expect(page.locator('#cot-estado')).toHaveAttribute('aria-live', 'polite');
        await expect(page.locator('#cot-estado')).toHaveAttribute('role', 'status');
      }

      const headingLevels = await page
        .locator('h1,h2,h3,h4,h5,h6')
        .evaluateAll((elements) => elements.map((element) => Number(element.tagName.substring(1))));
      expect(headingLevels[0]).toBe(1);
      for (let index = 1; index < headingLevels.length; index += 1) {
        expect(headingLevels[index] - headingLevels[index - 1]).toBeLessThanOrEqual(1);
      }
    });
  });
}

test.describe('Fichas de servicio', () => {
  test('el índice y la home enlazan las cinco fichas', async ({ page }) => {
    for (const path of ['/servicios', '/']) {
      await openRoute(page, path);
      const hrefs = await page
        .locator('a[href]')
        .evaluateAll((elements) => elements.map((element) => element.getAttribute('href') ?? ''));

      for (const slug of SERVICE_SLUGS) {
        expect(hrefs, `${path} debe enlazar /servicios/${slug}`).toContain(
          `${BASE_PREFIX}/servicios/${slug}/`
        );
      }
    }
  });
});

test.describe('Auditoría técnica', () => {
  test('canonical y Open Graph usan el mismo formato', async ({ page }) => {
    for (const path of ['/', '/contacto', '/servicios/podas', '/privacidad']) {
      await openRoute(page, path);
      const canonical = (await page.locator('link[rel="canonical"]').getAttribute('href'))?.trim();
      expect(canonical, `canonical de ${path}`).toMatch(/\/$/);
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        canonical ?? ''
      );
      await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute('content', 'es_CL');
    }
  });

  test('el breadcrumb del JSON-LD coincide con el canonical', async ({ page }) => {
    await openRoute(page, '/contacto');
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    const textos = await page.locator('script[type="application/ld+json"]').allTextContents();
    const breadcrumbs = textos
      .map(
        (texto) => JSON.parse(texto) as { '@type'?: string; itemListElement?: { item?: string }[] }
      )
      .filter((schema) => schema['@type'] === 'BreadcrumbList');

    expect(breadcrumbs).toHaveLength(1);
    const items = breadcrumbs[0].itemListElement ?? [];
    expect(items[items.length - 1]?.item).toBe(canonical);
  });

  test('/blog no se indexa ni aparece en el sitemap', async ({ request, baseURL }) => {
    const origin = baseURL ?? `http://127.0.0.1:4331${BASE_PREFIX}`;
    const blog = await request.get(new URL(`${BASE_PREFIX}/blog/`, origin).toString());
    expect(blog.ok()).toBeTruthy();
    expect(await blog.text()).toContain('name="robots" content="noindex, nofollow"');

    const sitemap = await request.get(new URL(`${BASE_PREFIX}/sitemap-0.xml`, origin).toString());
    expect(sitemap.ok()).toBeTruthy();
    const xml = await sitemap.text();
    expect(xml).not.toContain(`${BASE_PREFIX}/blog/`);
    expect(xml).toContain(`${BASE_PREFIX}/privacidad/`);
  });

  test('el foco usa un color con contraste suficiente sobre fondo claro', async ({ page }) => {
    await openRoute(page, '/');
    const color = await page.evaluate(() =>
      getComputedStyle(document.documentElement).getPropertyValue('--color-focus').trim()
    );
    expect(color).toBe('#2d5a27');
  });

  test('el menú móvil mantiene el foco entre el botón y el drawer', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await openRoute(page, '/');
    await page.locator('[data-menu-button]').click();

    for (let paso = 0; paso < 10; paso += 1) {
      await page.keyboard.press('Tab');
      const dentro = await page.evaluate(() => {
        const activo = document.activeElement as HTMLElement | null;
        return (
          !!activo &&
          (activo.hasAttribute('data-menu-button') || activo.closest('#menu-movil') !== null)
        );
      });
      expect(dentro, `foco fuera del menú en el paso ${paso + 1}`).toBeTruthy();
    }
  });

  test('el control manual de vídeo sigue visible con movimiento reducido', async ({ page }) => {
    await openRoute(page, '/trabajos');
    const toggle = page.locator('[data-video-toggle]').first();
    await expect(toggle).toBeVisible();
    await expect(toggle).toBeEnabled();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  test('la política de privacidad está enlazada y disponible', async ({ page }) => {
    await openRoute(page, '/contacto');
    const enlace = page.getByRole('link', { name: 'Política de Privacidad' }).first();
    await expect(enlace).toHaveAttribute('href', `${BASE_PREFIX}/privacidad/`);
    await enlace.click();
    await expect(page).toHaveURL(`${BASE_PREFIX}/privacidad/`);
    await expect(page.locator('h1')).toContainText('Política de Privacidad');
    await expect(page.getByText('Ley N° 19.496')).toBeVisible();
  });
});
