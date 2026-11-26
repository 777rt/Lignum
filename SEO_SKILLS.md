# SEO_SKILLS.md

Estado: `claude-seo` instalado localmente y verificado en este proyecto.

- 29 skills SEO descubiertas por OpenCode.
- 20 subagentes SEO descubiertos por OpenCode.
- 1 command hub: `/seo`.
- Runtime Python aislado listo; Chromium/Playwright listo.
- No se creó ni modificó `opencode.json`.
- No se modificó código fuente del proyecto.
- Único ajuste de configuración del proyecto: `.opencode/**` excluido de `eslint.config.js` y `.prettierignore` porque contiene dependencias y scripts de un repo de terceros, no código fuente de Lignum.
- Reinicia OpenCode para que la sesión actual cargue las skills y agentes nuevos. La verificación se hizo en procesos CLI nuevos.

## 1. Instalación y ubicación

| Elemento           | Ruta                                                                        | Uso                                                                       |
| ------------------ | --------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| Skills             | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\skills\<id>\SKILL.md`   | Descubrimiento automático de OpenCode.                                    |
| Subagentes         | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\agents\<id>.md`         | Subagentes invocables con `@<id>`.                                        |
| Command hub        | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\commands\seo.md`        | Define `/seo <subcomando> [argumentos]`.                                  |
| Runtime            | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\scripts\runtime.py`     | Entry point canónico de scripts, `setup` y `doctor`.                      |
| Entorno aislado    | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\.venv`                  | Dependencias Python del repo.                                             |
| Navegador          | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\ms-playwright`          | Chromium para auditorías que renderizan páginas.                          |
| Dependencias       | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\requirements.txt`       | Requisitos originales del repo.                                           |
| Manifiesto runtime | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\runtime-plugin.json`    | Permite que el runtime detecte el modo `manual`.                          |
| Licencia           | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\LICENSE-claude-seo.txt` | Licencia MIT original del repo.                                           |
| Ignorados locales  | `C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\.gitignore`             | Excluye `.venv/`, `ms-playwright/`, `runtime-state.json`, `__pycache__/`. |

Las skills y agentes se adaptaron con rutas absolutas locales porque el proyecto está en una ruta con espacio (`Cristian Garrido`). Todas las rutas en comandos deben ir entre comillas.

## 2. Funcionalidades disponibles

### Auditoría y análisis

- Auditoría completa de sitio con informe puntuado y priorizado (`seo-audit`).
- Análisis profundo de una sola URL (`seo-page`).
- SEO técnico: rastreo, indexación, seguridad, URLs, móvil, Core Web Vitals, renderizado, structured data e IndexNow (`seo-technical`).
- Calidad de contenido, E-E-A-T, legibilidad, contenido delgado y limpieza de patrones típicos de IA (`seo-content`).
- Schema.org JSON-LD: detección, validación y generación (`seo-schema`).
- Sitemaps XML: análisis y generación con plantillas por industria (`seo-sitemap`).
- Imágenes: alt, tamaños, formatos, lazy loading, CLS, metadatos y conversión WebP/AVIF (`seo-images`).
- GEO: AI Overviews, ChatGPT, Perplexity, Gemini, citabilidad y señales de marca (`seo-geo`).
- Agent readiness: Lighthouse Agentic Browsing, accessibility tree, robots.txt, Content-Signal, llms.txt, Markdown, WebMCP (`seo-agentic`).
- Keywords y arquitectura: clustering por SERP, hub-and-spoke y enlazado interno (`seo-cluster`).
- Planificación: SEO plan, content strategy, roadmap, calendario y arquitectura (`seo-plan`).
- Briefs de contenido con recuento por sección, keywords y plantillas por tipo de página (`seo-content-brief`).
- páginas de competencia: comparativas, alternativas, matrices de características y schema (`seo-competitor-pages`).
- SEO programático: plantillas, patrones de URL, enlazado interno, prevención de thin content e index bloat (`seo-programmatic`).
- SEO local: GBP, NAP, citas, reseñas, schema local y páginas de ubicación (`seo-local`).
- Maps: geo-grid, auditoría GBP, reseñas, NAP multiplataforma, radio de competidores y LocalBusiness schema (`seo-maps`).
- E-commerce: fichas de producto, product schema, Shopping, marketplaces y gaps de keywords (`seo-ecommerce`).
- Hreflang e internacional: detección de errores, validación de códigos y generación (`seo-hreflang`).
- Backlinks: perfil, anclas, toxicidad, competidores, gaps y candidatos a desautorización (`seo-backlinks`).
- SXO: tipos de página SERP, user stories y puntuación por persona (`seo-sxo`).
- Drift: baseline, diff e historial de cambios SEO críticos (`seo-drift`).
- FLOW: prompts del framework Find → Leverage → Optimize → Win (`seo-flow`).

### Command hub `/seo`

| Comando                                                | Función                                                        |
| ------------------------------------------------------ | -------------------------------------------------------------- |
| `/seo audit <url>`                                     | Auditoría completa con delegación a subagentes.                |
| `/seo page <url>`                                      | Análisis de una página.                                        |
| `/seo technical <url>`                                 | Auditoría técnica.                                             |
| `/seo content <url>`                                   | Calidad de contenido y E-E-A-T.                                |
| `/seo content-brief <tema o url>`                      | Brief SEO.                                                     |
| `/seo schema <url>`                                    | Schema.org.                                                    |
| `/seo sitemap <url o generate>`                        | Análisis o generación de sitemap.                              |
| `/seo images <url u optimize>`                         | SEO de imágenes y optimización de archivos.                    |
| `/seo geo <url>`                                       | GEO / AI Overviews.                                            |
| `/seo agentic [audit\|fix\|lighthouse\|refresh] <url>` | Preparación para agentes IA.                                   |
| `/seo plan <tipo de negocio>`                          | Plan estratégico.                                              |
| `/seo programmatic [url\|plan]`                        | SEO programático.                                              |
| `/seo competitor-pages [url\|generate]`                | Páginas comparativas y alternativas.                           |
| `/seo cluster <keyword semilla>`                       | Clustering semántico.                                          |
| `/seo sxo <url>`                                       | Search Experience Optimization.                                |
| `/seo drift baseline\|compare\|history <url>`          | Baseline, comparación e historial.                             |
| `/seo ecommerce <url>`                                 | E-commerce SEO.                                                |
| `/seo local <url>`                                     | SEO local.                                                     |
| `/seo maps [comando] [args]`                           | Inteligencia de Maps.                                          |
| `/seo hreflang [url]`                                  | Auditoría/generación hreflang.                                 |
| `/seo google [comando] [url]`                          | APIs de Google: GSC, PSI, CrUX, Indexing, GA4.                 |
| `/seo backlinks <url>`                                 | Perfil de backlinks.                                           |
| `/seo flow [etapa] [url\|tema]`                        | Framework FLOW.                                                |
| `/seo bing [comando] <url>`                            | Bing Webmaster e IndexNow; requiere configuración externa.     |
| `/seo dataforseo [comando]`                            | Datos live vía DataForSEO MCP; requiere configuración externa. |
| `/seo posthog [comando]`                               | PostHog vía MCP; requiere configuración externa.               |
| `/seo image-gen [caso] <descripción>`                  | Imágenes SEO con Gemini/nanobanana; requiere extensión banana. |
| `/seo shopify [crawl\|check] <url>`                    | Crawl firmado de Shopify; requiere `.shopify-env`.             |
| `/seo setup`                                           | Crea/renueva el runtime aislado y Chromium.                    |
| `/seo doctor`                                          | Comprueba el estado del runtime sin modificar nada.            |

Nota: el Quick Reference original también menciona `/seo matomo` y `/seo firecrawl`, pero esas skills no se instalaron; solo están las skills presentes en `skills/` del repo oficial.

## 3. Skills instaladas

| ID                     | Descripción                                                                                                                                                                                                                  |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `seo`                  | Hub universal. Detecta industria y enruta a la skill específica; úsalo solo cuando el dominio SEO es claro pero el flujo no.                                                                                                 |
| `seo-agentic`          | Audita y corrige la preparación para agentes IA: Lighthouse Agentic Browsing, accessibility tree, robots.txt, Content-Signal, WAF, llms.txt, Markdown, ai-catalog.json, discovery files y WebMCP.                            |
| `seo-audit`            | Auditoría completa de sitio con informe puntuado y priorizado. Solo para alcance site-wide.                                                                                                                                  |
| `seo-backlinks`        | Analiza perfil de backlinks, anclas, señales tóxicas, competidores, gaps y candidatos a `disavow`.                                                                                                                           |
| `seo-bing`             | Extensión de Bing Webmaster Tools e IndexNow para visibilidad en Bing/Copilot, datos de enlaces y envío de URLs.                                                                                                             |
| `seo-cluster`          | Agrupa keywords por solapamiento de SERP y diseña arquitectura hub-and-spoke con enlazado interno. `execute` requiere `blog-write` de `claude-blog` para escribir posts; si no está, genera briefs.                          |
| `seo-competitor-pages` | Genera páginas comparativas y de alternativas: `X vs Y`, matrices de características, schema y optimización de conversión.                                                                                                   |
| `seo-content`          | Evalúa utilidad, E-E-A-T, legibilidad, contenido delgado ypreparación para citas de IA; incluye limpieza de frases típicas de IA y caracteres Unicode invisibles.                                                            |
| `seo-content-brief`    | Genera briefs competitivos con word counts por sección, puntuación de competidores, colocación de keywords y plantillas por tipo de página.                                                                                  |
| `seo-dataforseo`       | Datos SEO reales vía DataForSEO MCP: SERP, keywords, backlinks, on-page, competidores, listings, visibilidad LLM y analítica de dominio. Requiere extensión/credenciales.                                                    |
| `seo-drift`            | Monitoriza drift SEO: captura baselines, detecta cambios y registra regresiones; equivalente a Git para SEO on-page.                                                                                                         |
| `seo-ecommerce`        | Analiza SEO de tiendas, catálogos y listings: páginas de producto, product schema, Shopping, marketplaces y gaps de keywords.                                                                                                |
| `seo-flow`             | Integra el framework FLOW (Find → Leverage → Optimize → Win) con 41 prompts de la knowledge base, licencia CC BY 4.0.                                                                                                        |
| `seo-geo`              | Audita y mejora contenido para AI Overviews y answer engines: citabilidad, claridad de entidades, acceso de crawlers, señales de marca y estructura por pasajes.                                                             |
| `seo-google`           | APIs de Google: Search Console, PageSpeed Insights v5, CrUX con 25 semanas dehistórico, Indexing API v3 y tráfico orgánico de GA4.                                                                                           |
| `seo-hreflang`         | Audita, valida y genera hreflang e SEO internacional; detecta errores comunes y valida códigos idioma/región.                                                                                                                |
| `seo-image-gen`        | Genera imágenes SEO con Gemini vía nanobanana-mcp: OG, social preview, hero, blog, producto, infografías, favicon y Pinterest pin. Requiere extensión banana.                                                                |
| `seo-images`           | Analiza SEO de imágenes: alt, tamaños, formatos, imágenes responsivas, lazy loading, CLS, image SERP y optimización de archivos WebP/AVIF e IPTC/XMP.                                                                        |
| `seo-local`            | Audita SEO local: Google Business Profile, consistencia NAP, citas, reseñas, schema local, páginas de ubicación y estructura multiubicación.                                                                                 |
| `seo-maps`             | Inteligencia de Maps: geo-grid, auditoría GBP por API, reseñas de Google/Tripadvisor/Trustpilot, NAP multiplataforma, radio de competidores y LocalBusiness schema. Tres niveles: gratuito, DataForSEO, DataForSEO + Google. |
| `seo-page`             | Analiza una sola URL: on-page, contenido, metadatos técnicos, schema, imágenes y rendimiento.                                                                                                                                |
| `seo-plan`             | Planificación estratégica para sitios nuevos o existentes: plantillas por industria, análisis competitivo, contenido, keywords e implementation roadmap.                                                                     |
| `seo-posthog`          | Extensión PostHog MCP como alternativa/complemento de GA4: tráfico orgánico, landing pages, dispositivo/país y referrers.                                                                                                    |
| `seo-programmatic`     | Planificación y análisis de SEO programático: motores de plantillas, URLs, enlazado interno automatizado, thin content e index bloat.                                                                                        |
| `seo-schema`           | Detecta, valida y genera Schema.org JSON-LD para una página o entidad.                                                                                                                                                       |
| `seo-shopify`          | Crawl completo de storefront Shopify usando la firma de Crawler Access de `.shopify-env` y alimentando el pipeline de `seo-audit`.                                                                                           |
| `seo-sitemap`          | Analiza sitemaps XML existentes o genera nuevos con plantillas por industria; valida formato, URLs y estructura.                                                                                                             |
| `seo-sxo`              | Diagnostica desajustes de experiencia de búsqueda e intención usando tipos de página SERP, user stories y puntuación por personas.                                                                                           |
| `seo-technical`        | Auditoría técnica: crawlability, indexability, seguridad, URLs, móvil, Core Web Vitals, renderizado, structured data e IndexNow. Excluye contenido y backlinks.                                                              |

## 4. Subagentes instalados

| Subagente         | Rol principal                                        |
| ----------------- | ---------------------------------------------------- |
| `seo-agentic`     | Agent readiness y accesibilidad para agentes IA.     |
| `seo-backlinks`   | Perfil de enlaces y señales tóxicas.                 |
| `seo-cluster`     | Clustering semántico y arquitectura de contenido.    |
| `seo-content`     | Calidad editorial, E-E-A-T y limpieza de contenido.  |
| `seo-dataforseo`  | Datos SEO live vía DataForSEO MCP.                   |
| `seo-drift`       | Baselines y regresiones SEO.                         |
| `seo-ecommerce`   | SEO de tiendas y catálogos.                          |
| `seo-flow`        | Prompts y etapas del framework FLOW.                 |
| `seo-geo`         | Visibilidad en motores de respuesta e IA.            |
| `seo-google`      | Datos de campo y APIs de Google.                     |
| `seo-image-gen`   | Generación de imágenes SEO.                          |
| `seo-local`       | SEO local y GBP.                                     |
| `seo-maps`        | Geo-grid, reseñas y NAP multiplataforma.             |
| `seo-performance` | Rendimiento y Core Web Vitals.                       |
| `seo-posthog`     | Analítica orgánica vía PostHog MCP.                  |
| `seo-schema`      | Structured data.                                     |
| `seo-sitemap`     | Sitemaps XML.                                        |
| `seo-sxo`         | Experiencia de búsqueda e intención.                 |
| `seo-technical`   | Auditoría técnica integral.                          |
| `seo-visual`      | Revisión visual ypreparación de activos/UI para SEO. |

Los 20 se registran con `mode: subagent`. No se conservaron `model`, `maxTurns` ni `tools` del frontmatter original.

## 5. Cómo invocarlas

En la TUI o CLI de OpenCode:

```text
@seo-audit audita https://www.ejemplo.cl
@seo-technical revisa crawlability e indexación de https://www.ejemplo.cl
@seo-schema valida el JSON-LD de https://www.ejemplo.cl
```

También:

```text
/seo audit https://www.ejemplo.cl
/seo technical https://www.ejemplo.cl
/seo schema https://www.ejemplo.cl
/seo doctor
```

Ejemplo CLI:

```powershell
opencode run "@seo-audit audita https://www.ejemplo.cl"
```

El command hub carga la skill `seo`, interpreta el primer argumento como subcomando y carga la skill `seo-*` correspondiente.

Scripts del runtime:

```powershell
python "C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\scripts\runtime.py" doctor --json
python "C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\scripts\runtime.py" setup
python "C:\Users\Cristian Garrido\Desktop\Lignum\.opencode\scripts\runtime.py" run seo_updates.py --limit 1 --json
```

La forma canónica para cualquier script incluido es `python "<ruta absoluta>\.opencode\scripts\runtime.py" run <script.py>`; no se usa un intérprete Python global ni el launcher bash original.

## 6. Dependencias y APIs externas

| Skill / grupo                                                                                                                               | Requisito                                                                                                                 | Estado                                                 |
| ------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------ |
| Auditoría, página, técnico, contenido, schema, sitemap, hreflang, SXO, plan, cluster, flow, drift, programático, ecommerce y agentic básico | Python, runtime aislado y herramientas web de OpenCode. Chromium/Playwright para renderizado.                             | Instalado y listo.                                     |
| `seo-google`                                                                                                                                | Credenciales/tokens de Google Search Console, PageSpeed Insights, CrUX, Indexing API y GA4 según instrucciones del skill. | No configuradas.                                       |
| `seo-dataforseo`, `seo-images` con SERP, `seo-maps` niveles premium, `seo-backlinks` premium                                                | DataForSEO MCP y credenciales.                                                                                            | No configurado.                                        |
| `seo-bing`                                                                                                                                  | Bing Webmaster Tools / IndexNow API key.                                                                                  | No configurado.                                        |
| `seo-posthog`                                                                                                                               | PostHog MCP.                                                                                                              | No configurado.                                        |
| `seo-image-gen`                                                                                                                             | Extensión banana / nanobanana-mcp con Gemini. Referencias copiadas; extensión no instalada.                               | No configurado.                                        |
| `seo-shopify`                                                                                                                               | Archivo local `.shopify-env` con Crawler Access signature para una tienda administrada.                                   | No creado.                                             |
| `seo-backlinks` gratuito                                                                                                                    | Moz, Bing y Common Crawl; puede funcionar sin API de pago, sujeto a disponibilidad externa.                               | Sin credenciales adicionales.                          |
| `seo-agentic` con Lighthouse local                                                                                                          | `npx lighthouse@latest` puede ser necesario según la ruta elegida.                                                        | No verificado; el runtime usa PSI v5 como alternativa. |
| `seo-flow`                                                                                                                                  | Knowledge base incluida en referencias, CC BY 4.0.                                                                        | Incluida.                                              |

## 7. Limitaciones de compatibilidad

1. Es una adaptación local para OpenCode, no el plugin de Claude Code: no se instalaron hooks `PostToolUse`, manifiesto de marketplace ni `${CLAUDE_PLUGIN_ROOT}`.
2. La sesión actual de OpenCode debe reiniciarse para cargar skills/agentes nuevos; se verificaron en procesos CLI nuevos.
3. Las rutas adaptadas son absolutas y específicas de `C:\Users\Cristian Garrido\Desktop\Lignum`; si el proyecto se mueve, hay que readaptarlas y ejecutar `setup` de nuevo.
4. No se registraron MCP servers ni credenciales. Las skills de extensiones quedan instaladas como instrucciones, pero no pueden consultar datos externos hasta configurarlas.
5. No se instalaron las skills de extensiones ausentes en `skills/`: `seo-ahrefs`, `seo-firecrawl`, `seo-matomo`, `seo-profound`, `seo-seranking`, `seo-unlighthouse`.
6. `/seo matomo` y `/seo firecrawl` aparecen en el Quick Reference por ser parte del documento original, pero no tienen skill instalada.
7. Los subagentes pierden `model`, `maxTurns` y `tools` del frontmatter original; heredan modelo y permisos de OpenCode.
8. Se eliminaron `user-invocable` y `argument-hint`; la invocación se hace con `@<skill-id>` y `/seo`.
9. No se usa Git Bash; todos los comandos adaptados llaman a `python "...\scripts\runtime.py"`.
10. Algunos flujos pueden escribir artefactos en el proyecto (por ejemplo baselines de drift o sitemaps generados). Ejecútalos solo cuando quieras esos archivos.
11. No se añadió ninguna funcionalidad que no exista en el repo oficial; las limitaciones anteriores son diferencias de integración, no mejoras inventadas.

## 8. Verificación realizada

```text
opencode debug skill
→ SEO skills discovered: 29

opencode agent list
→ SEO subagents discovered: 20

python "...\.opencode\scripts\runtime.py" doctor --json
→ ready: true
→ browser_ready: true
→ mode: manual
→ plugin_version: 2.6.3
→ python_version: 3.14
→ reasons: []

python "...\.opencode\scripts\runtime.py" run seo_updates.py --limit 1 --json
→ count: 1
→ total_matching: 66
→ freshness.stale: false
```

También se comprobó que no quedan `${CLAUDE_PLUGIN_ROOT}`, `user-invocable`, `argument-hint` ni llamadas al launcher bash en los Markdown instalados.

## 9. Fuente y licencia

- Repo oficial: <https://github.com/AgriciDaniel/claude-seo>
- Commit verificado: `c067311b497eff49110b73d4be33bdd3d7e6b40d`
- Versión declarada: `2.6.3`
- Autor: AgriciDaniel
- Licencia: MIT, `Copyright (c) 2026 agricidaniel`; copia local en `.opencode\LICENSE-claude-seo.txt`.
- Framework FLOW: CC BY 4.0 según el material incluido en el repo.
- Documentación OpenCode consultada: <https://opencode.ai/docs/skills/>, <https://opencode.ai/docs/agents/>, <https://opencode.ai/docs/commands/>.
