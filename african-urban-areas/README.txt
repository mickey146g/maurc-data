MAURC African Urban Areas Panel, version 1.0 (December 2026)
MAFLO African Urban Research Center (MAURC), Accra · info@maurc.net · www.maurc.net

WHAT THIS IS
Population and night-time light for 7,549 urban areas in 43 African countries, 2013 to 2021.
These are the data behind Appiah-Kubi, M. A. and Gyambibi, F. (2025), Cities 160, 105808.
Urban areas follow the Africapolis definition of an agglomeration, so a city's boundary is the
built-up area, not an administrative unit.

FILES
1. maurc_african_urban_areas_panel_v1.csv   (67,941 rows: 7,549 areas x 9 years; zipped as maurc_african_urban_areas_panel_v1.zip)
   area_id        Africapolis agglomeration ID
   area_name      Africapolis agglomeration name
   iso3           ISO 3166-1 alpha-3 country code
   country        Country name
   region         North, West, Central, East or Southern Africa
   longitude      Agglomeration centroid, decimal degrees (WGS84)
   latitude       Agglomeration centroid, decimal degrees (WGS84)
   year           2013 to 2021
   light_sum      Sum of annual VIIRS night-time light values (digital numbers) over all pixels inside the boundary
   light_mean     Mean value per pixel inside the boundary
   population     Population inside the boundary. Filled for 2015 and 2021 only (see Notes); blank in other years

2. maurc_african_urban_areas_summary_v1.csv  (7,549 rows, one per urban area)
   area_id, area_name, iso3, country, region, longitude, latitude   as above
   pop_2015                Population, 2015
   pop_2021                Population, 2021
   pop_avg_2015_2021       Average of pop_2015 and pop_2021 (the "mean city size" measure in the paper)
   light_sum_2013          light_sum in 2013
   light_sum_2021          light_sum in 2021
   light_mean_2013_2021    Average of light_sum over 2013 to 2021
   rank_pop_2021_country   Rank by pop_2021 within the country (1 = largest)
   rank_pop_2021_africa    Rank by pop_2021 across all 7,549 areas
   rank_light_2021_country Rank by light_sum_2021 within the country

NOTES
- Population for 2015 is the Africapolis estimate for the agglomeration. Population for 2021 is the
  GHS-POP R2023A grid summed inside the Africapolis boundary.
- Light values are sums of digital numbers, a relative measure of brightness. Compare them across
  places and years; they are not a measure of output in money.
- Zipf (Pareto) exponents are not included. Researchers can estimate them from the panel by
  regressing log rank on log size for each country and year.
- Some Africapolis agglomerations cover large dense rural-urban areas (for example "Kisumu" around
  Lake Victoria), so their totals are much larger than the city proper.

HOW TO CITE
Please cite the dataset and the paper it comes from.
Dataset:
MAFLO African Urban Research Center (MAURC), Appiah-Kubi, M. A. and Gyambibi, F. (2026). African
Urban Areas Panel, version 1.0 [dataset]. Zenodo. https://doi.org/10.5281/zenodo.25448253
Paper:
Appiah-Kubi, M. A. and Gyambibi, F. (2025). City size distribution of African countries: A spatial
analysis using geospatial data. Cities 160, 105808. https://doi.org/10.1016/j.cities.2025.105808

SOURCES AND LICENCES
- Africapolis 2020 (OECD/SWAC, 2023 edition). OECD terms allow copying, adapting and redistributing
  data for any purpose with attribution: OECD/SWAC (2020), Africapolis, www.africapolis.org.
- GHS-POP R2023A, European Commission Joint Research Centre (Schiavina et al., 2023). CC BY 4.0.
- Annual VIIRS night-time lights V2, Earth Observation Group, Colorado School of Mines
  (Elvidge et al., 2021). Free to use and redistribute with attribution.

LICENCE FOR THIS DATASET
MAURC releases these files under the Creative Commons Attribution 4.0 International licence (CC BY 4.0).
You may share and adapt them for any purpose if you credit MAURC and the three sources above.
