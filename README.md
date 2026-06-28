# North Korea Health Data Hub — Prototype v3

A multi-page static prototype for an English-language data hub by IHSAK, Korea University.

## Structure
- `index.html`: simple landing page
- `about.html`: institute and site purpose
- `methods.html`: data curation principles
- `all-indicators.html`: full indicator explorer
- category pages: 10 pages

## Data
- Current automated data source: World Bank Indicators API
- Country code: PRK
- Prototype catalog: 104 health-related candidate indicators across 10 categories
- Data are fetched in the browser when each category page is opened.

## Important limitations
- This is not an official data release.
- Some indicators will return no PRK values.
- Values may be reported, estimated, modelled, or imputed depending on the source.
- Review definitions, source version, and units before official publication.
- WHO, UNICEF, WUENIC, IHME GBD, UN DESA, FAOSTAT, and WFP should be added later as separate reviewed modules.
