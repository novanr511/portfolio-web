# 30 Primary Sources for Free Data Stories

**Status:** proposed shortlist for owner review, 2026-11-30
**Language:** every published data story is written in English. Source language does not change article language.
**Access check:** every URL returned HTTP 200 on 2026-11-30, following redirects where needed.
**Method:** direct HTTP and official APIs only. No monid was used. No value is pre-filled or invented here.
**Rule:** we cite these sources and write our own tables and image graphics. We do not copy their charts, XLS files, or paywalled products.

## Indonesia official statistics

1. **BPS inflation**
   URL: https://www.bps.go.id/id/statistics-table/2/MTk3IzI=/inflasi.html
   Topic question: How did Indonesia monthly and year-on-year inflation move across the latest reported period?
   Format: official statistics table. Check the table definitions at fetch time.

2. **BPS GDP by expenditure**
   URL: https://www.bps.go.id/id/statistics-table/2/MTIwIzI=/pdb-indonesia-menurut-pengeluaran.html
   Topic question: Which expenditure component contributed most to Indonesia GDP in the latest reported quarter?
   Format: official statistics table. Note current prices versus constant prices.

3. **BPS population**
   URL: https://www.bps.go.id/id/statistics-table/2/MTI4IzI=/jumlah-penduduk.html
   Topic question: How has Indonesia population changed over the latest reported years?
   Format: official statistics table. State whether the figure is a projection or census result.

4. **BPS open unemployment rate**
   URL: https://www.bps.go.id/id/statistics-table/2/MTIxIzI=/tingkat-pengangguran-terbuka.html
   Topic question: How did the open unemployment rate move across the latest reported period?
   Format: official statistics table. Define the denominator before using the number.

5. **BPS consumer price index**
   URL: https://www.bps.go.id/id/statistics-table/2/MTIzIzI=/indeks-harga-konsumen.html
   Topic question: Which CPI components changed most in the latest reported month?
   Format: official statistics table. Keep index and percentage change separate.

6. **BPS producer price index**
   URL: https://www.bps.go.id/id/statistics-table/2/MTI1IzI=/indeks-harga-produsen.html
   Topic question: What does the producer price index show about upstream price pressure?
   Format: official statistics table. Do not equate this with consumer inflation.

7. **BPS minimum wage**
   URL: https://www.bps.go.id/id/statistics-table/2/MTI5IzI=/upah-minimum.html
   Topic question: How did minimum wages differ across regions in the latest reported year?
   Format: official statistics table. State region, year, and nominal basis.

8. **Bank Indonesia BI-Rate**
   URL: https://www.bi.go.id/id/statistik/indikator/bi-rate.aspx
   Topic question: How did the BI-Rate change over the latest policy cycle?
   Format: official central bank indicator page. Record effective dates, not just years.

## International official data

9. **World Bank GDP, Indonesia**
   URL: https://api.worldbank.org/v2/country/IDN/indicator/NY.GDP.MKTP.CD?format=json
   Topic question: How did Indonesia nominal GDP in current US dollars change over the latest decade?
   Format: JSON API. State currency, current versus constant basis, and revision date.

10. **World Bank population, Indonesia**
    URL: https://api.worldbank.org/v2/country/IDN/indicator/SP.POP.TOTL?format=json
    Topic question: How does the World Bank population series compare with the national statistics series?
    Format: JSON API. Do not present two sources as one continuous series.

11. **World Bank merchandise exports, Indonesia**
    URL: https://api.worldbank.org/v2/country/IDN/indicator/NE.EXP.GNFS.CD?format=json
    Topic question: How did Indonesia goods and services exports move over the latest decade?
    Format: JSON API. Keep exports distinct from trade balance.

12. **World Bank poverty headcount, Indonesia**
    URL: https://api.worldbank.org/v2/country/IDN/indicator/SI.POV.DDAY?format=json
    Topic question: How did the extreme poverty headcount change over the available survey years?
    Format: JSON API. State the poverty line and survey year, not just the annual label.

13. **World Bank education expenditure, Indonesia**
    URL: https://api.worldbank.org/v2/country/IDN/indicator/SE.XPD.TOTL.GD.ZS?format=json
    Topic question: What share of GDP did Indonesia spend on education across the available years?
    Format: JSON API. State that this is government expenditure, not total education spending.

14. **WHO life expectancy**
    URL: https://ghoapi.azureedge.net/api/WHOSIS_000001
    Topic question: How did life expectancy at birth change in Indonesia over the available years?
    Format: JSON API. Filter by country, sex, and year before using values.

## Markets and companies

15. **EIA Brent crude spot price**
    URL: https://www.eia.gov/dnav/pet/hist/LeafHandler.ashx?n=PET&s=RBRTE&f=D
    Topic question: How did the Brent spot price move across the latest reported month or year?
    Format: official market data page. State unit and frequency.

16. **FRED 10-year US Treasury yield**
    URL: https://fred.stlouisfed.org/graph/fredgraph.csv?id=DGS10
    Topic question: How did the 10-year Treasury yield change over the latest reporting period?
    Format: CSV. State percent unit and observation frequency.

17. **FRED US unemployment rate**
    URL: https://fred.stlouisfed.org/graph/fredgraph.csv?id=UNRATE
    Topic question: How did the US unemployment rate move over the latest reported year?
    Format: CSV. Define the series and do not imply causality.

18. **BLS Consumer Price Index data**
    URL: https://download.bls.gov/pub/time.series/cu/cu.data.1.AllItems
    Topic question: What can the raw BLS CPI series show about US price changes?
    Format: large fixed-width text dataset. Filter series and area before use.

19. **SEC XBRL Apple selling and marketing expense**
    URL: https://data.sec.gov/api/xbrl/companyconcept/CIK0000320193/us-gaap/SellingAndMarketingExpense.json
    Topic question: How did Apple selling and marketing expense change over its latest four fiscal years?
    Format: JSON API. Pair with a revenue tag before computing a share.

20. **SEC XBRL Microsoft company facts**
    URL: https://data.sec.gov/api/xbrl/companyfacts/CIK0000789019.json
    Topic question: Which Microsoft expense line grew fastest against revenue in the latest four fiscal years?
    Format: JSON API. Select one tag per article and state the tag definition.

## Before writing

- Confirm which ten sources become the next batch.
- Fetch each source again at writing time. A source that cannot be fetched is dropped.
- No article is written from a value that is not present in the fetched source.
- Each article passes the data QA, graphic QA, and SEO/GEO gate before local review.

## Additional foreign sources

21. **Eurostat GDP, Germany**
    URL: https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_gdp?lang=en&geo=DE&unit=CP_MEUR&na_item=B1GQ
    Topic question: How did Germany nominal GDP in current euros change over the available years?
    Format: JSON API with query filters. Keep unit and price basis explicit.

22. **US Census 2020 population by state**
    URL: https://api.census.gov/data/2020/dec/pl?get=NAME,P1_001N&for=state:*
    Topic question: Which US states held the largest share of the 2020 census population?
    Format: JSON API. State that this is decennial census data, not an estimate.

23. **US Treasury average interest rates on outstanding debt**
    URL: https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/avg_interest_rates?page%5Bsize%5D=5
    Topic question: How did average interest rates by security type change in the latest reported period?
    Format: JSON API. Filter by security type and record date before use.

24. **ECB EUR per USD exchange rate**
    URL: https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?format=csvdata
    Topic question: How did the euro against the US dollar move over the latest reported period?
    Format: CSV from the European Central Bank. State direction of the quote.

25. **BLS US CPI series CUUR0000SA0**
    URL: https://api.bls.gov/publicAPI/v1/timeseries/data/CUUR0000SA0
    Topic question: What does the US all-items CPI series show over the latest reported year?
    Format: JSON API. State series ID, seasonality, and base period.

26. **World Bank inflation, United States**
    URL: https://api.worldbank.org/v2/country/USA/indicator/FP.CPI.TOTL.ZG?format=json
    Topic question: How did US inflation compare with the domestic CPI series?
    Format: JSON API. Do not present two series as one measure.

27. **World Bank exports, Germany**
    URL: https://api.worldbank.org/v2/country/DEU/indicator/NE.EXP.GNFS.CD?format=json
    Topic question: How did German goods and services exports change over the latest decade?
    Format: JSON API. State current US dollars and revision date.

28. **World Bank population, Japan**
    URL: https://api.worldbank.org/v2/country/JPN/indicator/SP.POP.TOTL?format=json
    Topic question: How did Japan population change over the latest reported decades?
    Format: JSON API. State whether values are projections for recent years.

29. **UN Data unemployment, United States**
    URL: https://data.un.org/Handlers/DownloadHandler.ashx?DataFilter=countryCode:840;indicatorCode:SL.UEM.TOTL.ZS&DataMartId=UNdata&Format=csv
    Topic question: How does the UN unemployment series compare with the BLS measure?
    Format: CSV. State definition and year before comparing series.

30. **Statistics Canada table 25-10-0001-01**
    URL: https://www150.statcan.gc.ca/t1/wds/rest/getFullTableDownloadCSV/25100001/en
    Topic question: What does the Canadian monthly CPI show about recent price changes?
    Format: CSV download. Filter geography and product group before use.

