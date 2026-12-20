MAURC Chinese Development Finance in Africa by Region (ADM1), version 1.0 (December 2026)
MAFLO African Urban Research Center (MAURC), Accra · info@maurc.net · www.maurc.net

WHAT THIS IS
Chinese government-backed development finance committed to African countries, 2000 to 2021,
counted by first-level administrative region (province, state or region) and year.
MAURC built this region-year table from AidData's Global Chinese Development Finance Dataset,
version 3.0, which we use in our research on Chinese aid, trust and crime in Africa.

FILE
maurc_chinese_finance_africa_adm1_year_v1.csv  (3,201 rows; 53 countries; 605 regions)
   iso3                  ISO 3166-1 alpha-3 code of the region's country
   country               Country name
   adm1_id               geoBoundaries ADM1 shape ID, as supplied by AidData
   adm1_name             Region name
   centroid_longitude    Region centroid, decimal degrees
   centroid_latitude     Region centroid, decimal degrees
   year                  Commitment year
   n_projects            Number of projects with a location in the region
   n_projects_oda_like   Of which classed as ODA-like (aid-like) by AidData
   commitments_usd2021_even_split   Commitment value in constant 2021 US dollars, shared equally
                                    across all regions where a project is located (AidData's
                                    even-split allocation)

NOTES
- Only projects that AidData recommends for aggregate analysis are included.
- About half of AidData's African projects (4,150 of 7,985) can be placed in a region. National
  programmes with no specific location are not in this file, so regional totals understate a
  country's total.
- A project located in several regions is counted once in each region.

HOW TO CITE
Please cite the dataset and its AidData source.
Dataset:
MAFLO African Urban Research Center (MAURC) and Appiah-Kubi, M. A. (2026). Chinese Development
Finance in Africa by Region (ADM1), version 1.0 [dataset]. Zenodo.
https://doi.org/10.5281/zenodo.25448308
Source: Custer, S. et al. (2023). Tracking Chinese Development Finance: An Application of AidData's
TUFF 3.0 Methodology. AidData at William & Mary. AidData (2023). Global Chinese Development Finance
Dataset, Version 3.0.

SOURCES AND LICENCES
- AidData's Global Chinese Development Finance Dataset, Version 3.0 is licensed under the Open Data
  Commons Attribution License (ODC-By 1.0). Any use must attribute AidData.
- Region boundaries and IDs: geoBoundaries, as supplied in AidData's ADM1 location file.

LICENCE FOR THIS DATASET
This file is a work produced from the AidData database and is shared under the same terms:
Open Data Commons Attribution License (ODC-By 1.0). Credit MAURC and AidData.
