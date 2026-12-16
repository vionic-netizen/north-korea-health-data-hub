# North Korea Health Data Hub

[North Korea Health Data Hub at Korea University](https://vionic-netizen.github.io/north-korea-health-data-hub/) · [Methods and attribution](https://vionic-netizen.github.io/north-korea-health-data-hub/methods.html)

IHSAK, Korea University. Research release of 16 December 2026.

## Data

The catalog contains 942 DPRK series across twelve topics. Of these, 906 have data. The 23,192 values include 2,430 UN medium projections for 2024–2050. Other series span 1950–2025. Source, indicator code and sex group define a series. Sources overlap and some years have no observations.

- [prk-observations.csv](prk-observations.csv) contains one row per North Korea series and year. Rows with no value are omitted. The lower and upper columns contain source bounds when available.
- [indicator_catalog.json](indicator_catalog.json) includes the release manifest, source links, definitions, units and coverage. Join indicators.id to series_id in the CSV. For indicators documented by multiple releases, check source_by_year.
- [hub-data.js](hub-data.js) supplies the topic pages and explorer. The assignment contains JSON with catalog.json, manifest.json and attributes.json keys. Each series stores a list of observations ordered by year. Positions are year, value, optional lower and upper bounds, and optional index in attributes.json.
- The explorer supports South Korea, China and Viet Nam as comparison countries. Use its Sources & methods view for provider exports. The catalog includes 36 empty DPRK series to make source gaps visible.
- The World Bank snapshot dates from 30 September 2026. WHO and UNICEF data were retrieved on 16 December 2026. Refreshing the World Bank API in a browser only changes that session.

## Explore North Korea health statistics

- [Disease burden and DALYs](https://vionic-netizen.github.io/north-korea-health-data-hub/burden.html) includes 22 GBD cause groups for 1990 and 2019 and their 95% uncertainty intervals.
- [DPRK reports](https://vionic-netizen.github.io/north-korea-health-data-hub/all-indicators.html?source=DPRK) includes census, health planning and national SDG statistics.
- [Nutrition and food security](https://vionic-netizen.github.io/north-korea-health-data-hub/nutrition.html) includes FAOSTAT food balances and three-year averages. Use the CSV reference_period column for these windows.
- [Population](https://vionic-netizen.github.io/north-korea-health-data-hub/population.html) and [projections](https://vionic-netizen.github.io/north-korea-health-data-hub/projections.html) separate UN WPP estimates through 2023 from medium projections through 2050. The CSV flags UN projections using is_un_projection.
- [Health system](https://vionic-netizen.github.io/north-korea-health-data-hub/health-system.html) includes 2024 occupational counts from WHO.

## Interpretation

TB notifications can change with detection and reporting. WHO is reviewing DPRK incidence and mortality estimates. TB programme finances cover a specific programme. The 2019 age-standardized hypertension estimates and 2024 crude projections represent distinct measures. Review the series notes before using the data.

WHO, Global TB Database, 2026, and country profiles listed in the methods, accessed 16 December 2026. We acknowledge data supplied by the Democratic People’s Republic of Korea, the Republic of Korea, China and Viet Nam. [WHO data terms](https://www.who.int/about/policies/publishing/data-policy/terms-and-conditions) apply. Other data retain their source terms. See [methods and full attribution](methods.html) before reuse. FAOSTAT data are adapted under CC BY 4.0. © 2024 United Nations, UN DESA Population Division, World Population Prospects 2024, adapted under CC BY 3.0 IGO. Published GBD study results are attributed by source and table, including Lee et al. (2022, corrected 2023), PLOS ONE. The hepatitis B results from Lu et al. (2026) are for noncommercial reuse under CC BY-NC 4.0.

## Maintenance

Serve this directory as a static website. The main routes are index.html, all-indicators.html, explorer.html, the twelve topic pages, methods.html and about.html. The earlier explorer.html.html path remains available. The current topic renderer uses topics.js, topics.css and the shared dataset. The legacy World Bank catalog under assets supports optional refresh and topic labels.

For each update, compare keys by country, series ID and year. Check units, sex, age and source definitions, preserve zeroes and distinguish omitted values. Record retrieval dates independently. Keep the CSV and catalog aligned with the shared data, update coverage totals, and test the explorer, new and old links, topic filters and downloads before publishing.
