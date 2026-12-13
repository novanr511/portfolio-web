import generated from "./data-stories.generated.json";

export type StoryRow = {
  slug: string;
  region: string;
  unit: string;
  first: { label: string; value: number };
  last: { label: string; value: number };
  peak: { label: string; value: number };
  trough: { label: string; value: number };
  change: number;
  pct: number | null;
  dropFromPeak: number;
  points: number;
  pairSlug?: string;
  pairUnit?: string;
  pairFirst?: { label: string; value: number };
  pairLast?: { label: string; value: number };
};

export type GeneratedStory = {
  slug: string;
  family: string;
  unitLabel: string;
  pairFamily?: string;
  pairUnitLabel?: string;
  pairExcluded?: number;
  sources: { label: string; url: string }[];
  rows: StoryRow[];
  summary: {
    countries: number;
    latestMin: number;
    latestMedian: number;
    latestMax: number;
    risen: number;
    fallen: number;
    flat: number;
    years: number;
    pairExcluded?: number;
  };
};

type Section = { heading: string; paragraphs: string[] };

export type StoryNarrative = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  h1: string;
  shortAnswer: string;
  tableCaption: string;
  sortLabel: string;
  showPeak?: boolean;
  sections: Section[];
  caveats: string[];
  definitions: { term: string; meaning: string }[];
  cannotAnswer: string[];
  wouldChange: string[];
  figure?: { src: string; alt: string; caption: string; width?: number; height?: number };
};

const generatedStories = generated.stories as unknown as Record<string, GeneratedStory>;

export const storyNarratives: StoryNarrative[] = [
  {
    slug: "extreme-poverty-who-cut-it-fastest",
    eyebrow: "Extreme poverty · 34 countries",
    title: "Extreme poverty: the biggest percentage change is the least meaningful one",
    description:
      "Germany tops this set with a 600 percent rise, from 0.1 to 0.7 percent of the population. India and Viet Nam cut their rates by more than half.",
    h1: "Who actually cut extreme poverty, and who only looks like they did?",
    shortAnswer:
      "Ranked by relative change, Germany leads 34 countries: its headcount under the USD 3.00-a-day line rose from 0.1 percent in 2015 to 0.7 percent in 2022. Ranked by the size of the fall, India went from 50.9 percent in 1983 to 2.6 in 2023 and Viet Nam from 17.6 in 2008 to 1.6 in 2022. Nigeria remains the outlier, at 41.8 percent in 2022.",
    tableCaption:
      "Headcount ratio at USD 3.00 a day, sorted by relative change. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change, highest first.",
    sections: [
      {
        heading: "Why percentage change misleads at the bottom",
        paragraphs: [
          "At a base near zero, rounding dominates. Germany's 600 percent is a change of 0.6 percentage points, from 0.1 to 0.7 percent. Sweden's 100 percent is 0.4 points. A ranking built on relative change rewards small numbers, not large movements.",
          "The same ranking puts Malaysia, China and Thailand at the bottom with -100 percent, because each reached 0.000. That is a rounded reading, not proof that nobody lives below the line."
        ]
      },
      {
        heading: "What the set does show",
        paragraphs: [
          "The spread is enormous. Nigeria ends at 41.8 percent of its population, against a median of 0.7 across the 34 countries. Twenty-eight end below 2 percent.",
          "The largest absolute falls belong to India (48.3 points), South Africa (27.2) and the Philippines (19.0). Their windows are long, starting in 1983, 1993 and 2003, so part of each fall predates any recent policy."
        ]
      },
      {
        heading: "What this cannot tell you",
        paragraphs: [
          "A headcount is a threshold measure. It says how many people fall below USD 3.00 a day, not how far below, and it ignores everyone just above the line.",
          "The years differ per country. A 1983 reading and a 2022 reading describe two different economies, not two moments of one."
        ]
      }
    ],
    caveats: [
      "Windows differ per country: first years run from 1983 to 2022, latest years from 2020 to 2025.",
      "Values are rounded official shares; 0.000 means a rounded zero, not an empty population.",
      "The series gives no cause for any change.",
      "The USD 3.00 line is one threshold. A national or USD 2.15 line would rank the countries differently.",
      "Relative change is unstable near zero: Germany's move from 0.1 to 0.7 percent is +600 percent, while India's 48.3 point fall is -94.89 percent.",
      "A country whose latest year is 2025 had more time to fall than one that ends in 2020.",
      "The set holds the countries with notes, not every country, so the median describes this sample only."
    ],
    definitions: [
      { term: "Headcount ratio at USD 3.00 a day", meaning: "The share of a country's population living below USD 3.00 a day, as reported by the World Bank." },
      { term: "First and latest reading", meaning: "The earliest and most recent observation in that country's note. They are not fixed calendar years." },
      { term: "Change %", meaning: "The absolute change divided by the first reading. It is not the share of the population gained or lost." }
    ],
    cannotAnswer: [
      "Whether the same people stayed poor from the first year to the latest.",
      "Which policies or conditions caused a country's rate to fall.",
      "What the rate will be after each latest reading."
    ],
    wouldChange: [
      "A different poverty line, such as USD 2.15 or a national line.",
      "Revised 2025 estimates that move the latest readings.",
      "Subnational data showing the national rate hides very different regions."
    ],
  },
  {
    slug: "life-expectancy-the-2021-setback",
    eyebrow: "Life expectancy · 48 countries",
    title: "Life expectancy: the 2021 setback, and who never got it back",
    description:
      "30 of 48 countries recorded their lowest value in 2020 or 2021. By 2024, 13 were still below their own earlier peak.",
    h1: "How deep was the 2021 fall, and who recovered?",
    shortAnswer:
      "The median series in this set bottomed in 2021. Thirty of 48 countries recorded their lowest value in 2020 or 2021, and 37 had recovered more than a year above that trough by 2024. Yet 13 still sat below their earlier peak. Switzerland ends highest at 84.407 years, Nigeria lowest at 54.635.",
    tableCaption:
      "Life expectancy at birth in years, sorted by how far the latest reading sits below each country's peak.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The fall was not evenly distributed",
        paragraphs: [
          "Some countries lost several years. India fell from 70.746 in 2019 to 67.282 in 2021, and Mexico from 74.530 to 69.750.",
          "Others barely moved. Australia starts at 82.500 in 2017, peaked at 83.300 in 2021, and ends at 83.051. Its wobble is small compared with India's."
        ]
      },
      {
        heading: "What recovery looks like",
        paragraphs: [
          "Thirty-seven countries ended at least a year above their own trough. Bangladesh went from 71.103 in 2021 to 74.930 in 2024, its highest reading in the window."
        ]
      },
      {
        heading: "What the series cannot tell you",
        paragraphs: [
          "It gives no cause for the fall or the rebound and no age breakdown. Period life expectancy is a snapshot of mortality in one year, not the lifespan of anyone alive."
        ]
      }
    ],
    caveats: [
      "First readings are from 2017 to 2020; latest readings are from 2023 to 2024.",
      "Values are rounded national period estimates.",
      "The series gives no cause for the fall or the rebound.",
      "Period life expectancy describes one year's mortality conditions. It is not the lifespan of anyone alive.",
      "A fall of a few tenths of a year can sit within revision noise, so differences that size should not be over-read.",
      "The peak column is the highest reading in the window, not a recent maximum.",
      "National averages hide differences by sex, region and income."
    ],
    definitions: [
      { term: "Life expectancy at birth", meaning: "The average number of years a newborn would live if the age-specific mortality rates observed in that year stayed constant." },
      { term: "Period estimate", meaning: "A summary of one year's mortality conditions, not a prediction for any person." },
      { term: "Peak", meaning: "The highest reading in each country's window. The latest reading can be lower." }
    ],
    cannotAnswer: [
      "Which age groups or causes drove the 2020 and 2021 fall.",
      "Whether the recovery reflects health gains or a return to the prior trend.",
      "How life expectancy differs by region, sex or income inside a country."
    ],
    wouldChange: [
      "Age- and cause-specific mortality data for 2020 and 2021.",
      "Revised estimates that shift countries by more than a few tenths of a year.",
      "Cohort rather than period measures."
    ],
  },
  {
    slug: "renewable-electricity-share-what-it-measures",
    eyebrow: "Renewable electricity · 25 countries",
    title: "Renewable electricity is 80 percent in Austria and under 2 percent in Bangladesh",
    description:
      "The share is renewable generation divided by total generation. That denominator moves for reasons a country does not control.",
    h1: "What does the renewable electricity share actually measure?",
    shortAnswer:
      "In 2021 the share ran from 1.507 percent in Bangladesh to 79.911 in Austria, with a median of 37.154 across 25 countries. Twenty countries ended above their 2014 level, but in 16 of 25 the 2021 reading was not the highest in the series. Brazil peaked at 83.176 in 2020 and ended at 77.375.",
    tableCaption: "Renewable electricity output as a share of total output, 2021, highest first.",
    sortLabel: "Sorted by the 2021 share, highest first.",
    sections: [
      {
        heading: "Numerator and denominator",
        paragraphs: [
          "The figure is renewable output divided by total output. A country can add wind and solar while its share falls, if total demand grows faster or if hydro output drops in a dry year."
        ]
      },
      {
        heading: "Why the share can fall without a policy reversal",
        paragraphs: [
          "Denmark peaked at 81.617 in 2020 and ended at 78.959. Brazil peaked at 83.176 and ended at 77.375. Both remain high, and both fell in the final year.",
          "Ghana is the largest decline in the set: 64.901 in 2014 to 34.867 in 2021."
        ]
      },
      {
        heading: "What it cannot tell you",
        paragraphs: [
          "It says nothing about total generation, installed capacity, or emissions. A country with a high share and a growing grid can emit more in absolute terms than one with a low share and a small grid."
        ]
      }
    ],
    caveats: [
      "All rows cover 2014 to 2021, so the years are comparable.",
      "The share is an output ratio, not a measure of installed capacity.",
      "No cause is given for any change.",
      "Renewables here include hydro, wind, solar and bioenergy. A hydro-heavy grid and a wind-heavy grid can show the same share.",
      "A share can fall when total generation grows, even if renewable output rises.",
      "2021 is the latest year in the source, not the latest year possible.",
      "The set holds the countries with notes, not every country."
    ],
    definitions: [
      { term: "Renewable electricity output", meaning: "Electricity generated from renewable sources divided by total electricity generation, as a percent." },
      { term: "Share of total", meaning: "The denominator is total output, so the figure depends on non-renewable generation as much as on renewables." },
      { term: "Capacity versus output", meaning: "Installed capacity is what a grid could generate; output is what it did. This page measures output." }
    ],
    cannotAnswer: [
      "Whether a country's absolute renewable generation grew.",
      "What the share implies for emissions.",
      "Whether a policy caused a change."
    ],
    wouldChange: [
      "Total generation in terawatt-hours beside the share.",
      "Installed capacity and emissions data.",
      "A later year of observations."
    ],
  },
  {
    slug: "aging-japan-kenya-korea",
    eyebrow: "Population aged 65+ · 25 countries",
    title: "Japan is 30 percent over 65. Kenya is 3. Every country here aged, at very different speeds.",
    description:
      "All 25 countries raised their share between 2018 and 2025. Korea rose 40.65 percent; Japan only 5.82 from an already high base.",
    h1: "Who is aging fastest, and who starts from the highest base?",
    shortAnswer:
      "Japan ends at 29.994 percent of its population aged 65 or over in 2025, against 3.021 percent in Kenya. Korea rose fastest in relative terms, from 14.454 to 20.330 percent, a 40.65 percent increase. Japan rose 5.82 percent because it began the window at 28.345.",
    tableCaption: "Share of the population aged 65 and above in 2025, highest first.",
    sortLabel: "Sorted by the 2025 share, highest first.",
    sections: [
      {
        heading: "Level and speed are different questions",
        paragraphs: [
          "Japan has the highest share and one of the slowest relative increases. Korea has a middle share and the fastest rise. A ranking by level and a ranking by speed disagree.",
          "A reader who wants to know where a country is going should look at both, not at either alone."
        ]
      },
      {
        heading: "Why every share rose",
        paragraphs: [
          "All 25 countries moved up between 2018 and 2025. Longer lifespans and lower birth rates both raise the share, and this series does not separate them."
        ]
      },
      {
        heading: "What the share does not say",
        paragraphs: [
          "It says nothing about health, labour force participation, or the dependency ratio. A country at 30 percent is not automatically older in every sense than one at 20 percent."
        ]
      }
    ],
    caveats: [
      "Every row spans 2018 to 2025, so no country has a longer window than another.",
      "The share is a reported population ratio, not a projection.",
      "No cause is attributed to the rise.",
      "A share can rise because young people leave, not only because people live longer.",
      "Seven years cannot show demographic momentum; this window may not reflect the longer trend.",
      "The dependency ratio and labour force participation are different measures.",
      "Population estimates may be revised."
    ],
    definitions: [
      { term: "Population aged 65 and above", meaning: "The share of the total population aged 65 or older, as reported by the source." },
      { term: "Level and speed", meaning: "Level is the share at one date. Speed is the percent change in the share over the window." },
      { term: "Old-age dependency ratio", meaning: "People aged 65 and over divided by the working-age population. It is a different measure from this share." }
    ],
    cannotAnswer: [
      "Whether a pension or health system can support the share.",
      "How many years an older person can expect to live after 65.",
      "What caused the rise in any country."
    ],
    wouldChange: [
      "Old-age dependency ratios and labour force participation.",
      "Migration data, since emigration of younger people raises the share.",
      "Projections to 2050 from a named source."
    ],
  },
  {
    slug: "inflation-the-2022-spike",
    eyebrow: "Consumer price inflation · 26 countries",
    title: "Every country here peaked before its latest reading. Seventeen are still above where they started.",
    description:
      "19 of 26 peaked in 2022 and five in 2023. The spike has passed, but it did not leave every rate where it found it.",
    h1: "Was the inflation spike temporary everywhere?",
    shortAnswer:
      "All 26 countries peaked before their latest reading. Nineteen peaked in 2022 and five more in 2023, yet 17 of 26 ended in 2025 above their 2018 rate. Sri Lanka went from 49.721 percent in 2022 to -4.764 in 2025. Ghana is still at 14.205.",
    tableCaption: "Annual consumer price inflation, sorted by change since 2018, highest first.",
    sortLabel: "Sorted by relative change from 2018 to 2025, highest first.",
    sections: [
      {
        heading: "The spike was shared",
        paragraphs: [
          "A common peak year is unusual across 26 countries. Nineteen topped out in 2022, and five more in 2023. A shared shock fits that pattern better than 26 independent policy stories."
        ]
      },
      {
        heading: "The aftermath was not",
        paragraphs: [
          "Seventeen countries end above their 2018 rate while nine end below. Ireland rises from 0.471 to 2.210 and Sri Lanka falls from 2.135 to -4.764. The same peak year produced very different endings."
        ]
      },
      {
        heading: "What a rate does not show",
        paragraphs: [
          "Inflation is a rate of change. A negative reading in Sri Lanka does not mean prices are back to 2018 levels, only that they fell in the latest year compared with the year before."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025, so the years are comparable.",
      "The series is annual consumer price inflation as reported by the source.",
      "No cause is attributed to the spike or its end.",
      "Inflation is a rate of change. A negative reading does not mean prices are back to earlier levels.",
      "Relative change of a rate near zero is unstable: small bases produce large percentages.",
      "Consumer price baskets differ between countries.",
      "Peak years may be revised."
    ],
    definitions: [
      { term: "Consumer price inflation", meaning: "The annual percentage change in a country's consumer price index." },
      { term: "Peak", meaning: "The highest annual rate in the window, not the highest price level." },
      { term: "Disinflation", meaning: "A falling inflation rate. Prices can still be rising, only more slowly." }
    ],
    cannotAnswer: [
      "Whether purchasing power recovered: a falling rate does not mean falling prices.",
      "Why the peak happened in 2022 in most countries.",
      "How different households experienced the same average rate."
    ],
    wouldChange: [
      "Core inflation, which strips food and energy.",
      "Wage data read alongside prices.",
      "Revised CPI series."
    ]
  },
  {
    slug: "life-expectancy-the-latest-picture",
    eyebrow: "Life expectancy · 48 countries",
    title: "Life expectancy spans about 30 years between the highest and lowest country here",
    description:
      "Switzerland ends at 84.407 years, Nigeria at 54.635. The median is 78.017, and 45 of 48 countries improved from their first reading.",
    h1: "How wide is the gap in life expectancy across these 48 countries?",
    shortAnswer:
      "In the latest reading, life expectancy runs from 54.635 years in Nigeria to 84.407 in Switzerland, a gap of roughly 30 years, with a median of 78.017. Forty-five of the 48 countries ended above their first reading. The three that ended lower are Thailand at 76.564, Germany at 80.793 and the Philippines at 69.946.",
    tableCaption: "Life expectancy at birth in years, latest reading, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The gap between countries is larger than the change within them",
        paragraphs: [
          "The spread from Nigeria to Switzerland is about 30 years. Across the same set, the typical country moved by about a year over its window. Cross-country differences in this sample dwarf the year-to-year changes.",
          "That gap is a comparison of national period estimates, not a ranking of health systems. It sums mortality at every age in one year."
        ]
      },
      {
        heading: "Most countries ended higher than they began",
        paragraphs: [
          "Forty-five of 48 improved from first to latest. Uganda rose 5.08 percent and Bangladesh 4.64 percent, but a large percentage from a low base can still be an absolute gain of only a few years.",
          "Only three countries ended lower, each by less than half a year: Thailand, Germany and the Philippines. Small differences of that size should not be over-read."
        ]
      },
      {
        heading: "What a national average hides",
        paragraphs: [
          "A single figure conceals differences by sex, region and income. It also reports one year's mortality conditions, not the lifespan of anyone alive."
        ]
      }
    ],
    caveats: [
      "First readings are from 2017 to 2020; latest readings are from 2023 to 2024.",
      "Values are rounded national period estimates.",
      "The source does not explain why countries differ.",
      "A period estimate summarises one year of mortality. It is not a prediction for anyone alive.",
      "A difference of a few tenths of a year can sit within revision noise.",
      "National averages hide differences by sex, region and income.",
      "The set holds countries with notes, not every country, so the median describes this sample only."
    ],
    definitions: [
      { term: "Life expectancy at birth", meaning: "The years a newborn would live if the mortality rates of that year, by age, stayed unchanged." },
      { term: "Period estimate", meaning: "One year's mortality conditions, summarised; not a forecast for anyone." },
      { term: "Latest reading", meaning: "The most recent observation in that country's note, which is not the same year for every country." }
    ],
    cannotAnswer: [
      "Why the gap between countries is so large.",
      "How life expectancy differs by sex, region or income inside a country.",
      "Whether the gap between the highest and lowest country narrowed over time, since the windows differ."
    ],
    wouldChange: [
      "Age-specific mortality data rather than a single summary figure.",
      "Revised estimates that shift a country by more than a few tenths of a year.",
      "Cohort life expectancy rather than period measures."
    ]
  },
  {
    slug: "gdp-per-capita-who-moved-fastest",
    eyebrow: "GDP per capita · 47 countries",
    title: "Turkiye's dollar GDP per capita rose 92 percent. Nigeria's fell 41 percent.",
    description:
      "Measured in current US dollars, the fastest riser and the biggest faller are both partly a price and currency story.",
    h1: "Which countries saw GDP per capita rise fastest, and which fell?",
    shortAnswer:
      "From each country's first to latest reading, Turkiye rose 92.06 percent, Poland 81.50 and Ireland 62.85. Nigeria fell 40.51 percent, Japan 11.55 and South Africa 4.58. The latest readings run from USD 1,206 in Uganda to USD 131,592 in Ireland, with a median of USD 18,599 across 47 countries.",
    tableCaption: "GDP per capita in current US dollars, sorted by relative change, highest first.",
    sortLabel: "Sorted by relative change from first to latest reading, highest first.",
    sections: [
      {
        heading: "Current dollars mix output with prices and exchange rates",
        paragraphs: [
          "The figures are not adjusted for inflation or converted at purchasing power parity. A country with high inflation or a weaker local currency can post a large dollar gain or loss that says little about the volume of output.",
          "A constant-price or PPP series would rank the same countries differently. This page cannot say by how much."
        ]
      },
      {
        heading: "Relative and absolute moves are different sizes",
        paragraphs: [
          "Ireland's latest reading of USD 131,592 is the highest here, and Uganda's USD 1,206 the lowest. A 92.06 percent rise from USD 9,684 adds about USD 8,915, while a 40.51 percent fall from USD 2,058 removes about USD 834.",
          "Ranking by percentage change puts the small base at the top. Ranking by the absolute change would not."
        ]
      },
      {
        heading: "What this ranking does not say",
        paragraphs: [
          "It does not rank living standards. GDP per capita ignores distribution, unpaid work and the different prices people face in each country."
        ]
      }
    ],
    caveats: [
      "Values are current US dollars, not adjusted for inflation or purchasing power.",
      "Every row spans the same eight years, 2018 to 2025.",
      "The denominator is a population estimate that can be revised.",
      "Relative change is unstable when the first reading is small.",
      "No cause is attributed to any move.",
      "GDP per capita is an average and says nothing about distribution.",
      "This is a 47-country sample, not the full world."
    ],
    definitions: [
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in this case in current US dollars." },
      { term: "Current US dollars", meaning: "Values converted at market exchange rates without removing price inflation." },
      { term: "Purchasing power parity", meaning: "An alternative conversion that adjusts for price differences between countries. It is not used here." }
    ],
    cannotAnswer: [
      "Whether people in a country are better off, since distribution and prices are outside the figure.",
      "What caused a country's rise or fall.",
      "How the ranking would change under PPP or constant-price measures."
    ],
    wouldChange: [
      "A PPP-adjusted series.",
      "GDP in constant prices.",
      "Distributional data such as median income."
    ]
  },
  {
    slug: "unemployment-where-the-direction-changed",
    eyebrow: "Unemployment · 30 countries",
    title: "Unemployment fell from its peak almost everywhere. Finland is the exception.",
    description:
      "Brazil and Colombia gave back more than seven points from their peaks, while Finland set a new high in 2025 at 9.461 percent.",
    h1: "Where did unemployment reverse after its peak, and where did it keep climbing?",
    shortAnswer:
      "Brazil and Colombia each fell more than 7.6 points from their peaks, both recorded in 2020. Twenty-nine of 30 countries sit below their peak. Finland is the exception: its latest reading of 9.461 percent in 2025 is its highest, up 28.53 percent from 2018.",
    tableCaption: "Unemployment rate in percent, sorted by distance below peak, largest first.",
    sortLabel: "Ordered by how far each rate fell from its own peak.",
    showPeak: true,
    sections: [
      {
        heading: "Peaks cluster in one year, but recovery differs",
        paragraphs: [
          "Most series peak in 2020 and fall afterwards, which is why the distance from peak is a recovery measure rather than a policy result. Brazil's peak was 13.697 percent and Colombia's 15.983 percent.",
          "The recovery from a peak is not the same as a low rate. Colombia ends at 8.290 percent, while Switzerland ends at 4.873."
        ]
      },
      {
        heading: "Recovery and improvement disagree",
        paragraphs: [
          "Twelve countries end higher than they started even though most sit below their peak. Germany is 0.327 points above 2018 and the United Kingdom 0.601 above.",
          "A ranking by distance from peak and a ranking by change since the first reading therefore disagree."
        ]
      },
      {
        heading: "What an unemployment rate leaves out",
        paragraphs: [
          "It excludes people who stopped looking for work, and it does not measure hours or informality. A falling rate can coexist with a smaller labour force."
        ]
      }
    ],
    caveats: [
      "Definitions and surveys differ by country; some series are modelled estimates.",
      "Windows differ by country, so peaks fall in different years.",
      "The rate records an outcome; it does not identify what produced it.",
      "The unemployment rate is not a measure of hardship on its own.",
      "Distance from peak depends on the peak year, which may be 2018 for some countries.",
      "Values are rounded.",
      "Thirty countries are covered here, not every labour market."
    ],
    definitions: [
      { term: "Unemployment rate", meaning: "The share of the labour force without work who are available for and seeking it." },
      { term: "Peak", meaning: "The highest reading in each country's window, not a national record." },
      { term: "Distance below peak", meaning: "Peak minus latest reading. It measures how far a country has come back, not how low its rate is." }
    ],
    cannotAnswer: [
      "Whether the people who found work found good work.",
      "How labour force participation changed alongside the rate.",
      "What caused the peaks or the recoveries."
    ],
    wouldChange: [
      "Participation and employment-to-population data.",
      "Hours worked.",
      "A harmonised unemployment series across countries."
    ]
  },
  {
    slug: "fertility-the-latest-picture",
    eyebrow: "Fertility · 25 countries",
    title: "Every country in this set became less fertile. China is now barely above one birth per woman.",
    description:
      "The median latest rate is 1.47, well below the roughly two births per woman often taken as replacement in the absence of migration.",
    h1: "How far has fertility fallen, and where does it stand now?",
    shortAnswer:
      "All 25 countries ended below their first reading. China has the lowest latest rate at 1.013, down 43.57 percent from 1.795, followed by Spain at 1.100 and Chile at 1.140. Ghana remains highest at 3.344, with Israel at 2.870. The median is 1.47.",
    tableCaption: "Births per woman in the latest year, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "No country in the set rose",
        paragraphs: [
          "That uniformity is the finding. Every series is lower in its latest year than in its first, from a 3.04 percent fall in Bangladesh to 43.57 percent in China.",
          "A uniform direction across 25 countries does not establish a common cause. The series gives no reason for the decline."
        ]
      },
      {
        heading: "Level and change disagree",
        paragraphs: [
          "Israel has a high rate and a modest relative fall, while China has a low rate and the largest fall. Ranking by level and ranking by change put different countries first.",
          "Ghana's 3.344 is far above the median of 1.47, yet it also declined."
        ]
      },
      {
        heading: "What the rate does not predict",
        paragraphs: [
          "Births per woman is not a population forecast on its own. Migration and age structure also shape population, and this is a period measure for one year."
        ]
      }
    ],
    caveats: [
      "The rate is a period measure for the latest reported year, not a cohort's completed fertility.",
      "Windows differ by country.",
      "Values are rounded.",
      "No cause is attributed to the decline.",
      "It is not a population projection; migration and age structure also matter.",
      "Replacement level is around two births per woman but depends on mortality and sex ratio.",
      "The 25 countries here are a sample, not a global total."
    ],
    definitions: [
      { term: "Total fertility rate", meaning: "The number of births per woman implied by the age-specific birth rates of one year." },
      { term: "Replacement level", meaning: "The fertility that keeps a population stable without migration, often taken as roughly two births per woman." },
      { term: "Period measure", meaning: "A summary of one year's birth rates, not the completed family size of any cohort." }
    ],
    cannotAnswer: [
      "What the population will be in future decades.",
      "Why fertility fell in any country.",
      "Which policy, if any, would change it."
    ],
    wouldChange: [
      "Age-specific fertility data.",
      "Cohort measures of completed fertility.",
      "Migration and population data for a projection."
    ]
  },
  {
    slug: "dpt-immunization-who-moved-fastest",
    eyebrow: "DPT immunization · 46 countries",
    title: "DPT coverage fell in 28 countries. The Philippines lost 18 points from its peak.",
    description:
      "Nigeria rose 21.82 percent from a low base, while the Philippines, Argentina and South Africa ended below where they started.",
    h1: "Did DPT coverage rise or fall across these countries?",
    shortAnswer:
      "Twenty-eight of 46 countries ended lower than their first reading, 13 rose and five were flat. The Philippines fell 15.48 percent, Argentina 14.77 and South Africa 11.90. Nigeria gained 21.82 percent, from 55 to 67 percent. The median latest reading is 94 percent.",
    tableCaption: "DPT immunization coverage in percent, sorted by relative change, highest first.",
    sortLabel: "Ordered by relative gain or loss since the first reading.",
    sections: [
      {
        heading: "Most countries slipped",
        paragraphs: [
          "The median country ends at 94 percent, yet 28 of 46 sit below their own first reading. A high average can hide a decline in most members.",
          "Five countries were flat, at the same rounded level at both ends."
        ]
      },
      {
        heading: "Falls are not all equal",
        paragraphs: [
          "The Philippines went from 84 to 71, with a peak of 89 in 2023. Argentina went from 88 to 75. In both, the latest reading is below the peak as well as the start.",
          "Nigeria's 21.82 percent gain starts from 55 percent and ends at 67, the lowest latest level here."
        ]
      },
      {
        heading: "What a coverage rate records",
        paragraphs: [
          "It records estimated doses relative to the target population, not immunity, access, or stock reliability. The source gives no cause for any change."
        ]
      }
    ],
    caveats: [
      "Coverage figures are estimates and can be modelled.",
      "All rows cover 2017 to 2024.",
      "Values are rounded whole percents.",
      "The source gives no reason for any change in coverage.",
      "A national average hides differences between regions and groups.",
      "Stockouts and access are not recorded here.",
      "These 46 countries are a sample of national programmes."
    ],
    definitions: [
      { term: "DPT immunization coverage", meaning: "The estimated share of the target population that received the DPT vaccine doses counted." },
      { term: "Peak", meaning: "The highest reading in each country's window." },
      { term: "Modelled estimate", meaning: "A figure that combines reported administrative data with survey and other inputs, rather than a raw count." }
    ],
    cannotAnswer: [
      "Why coverage changed in a country.",
      "Whether children who missed DPT missed other vaccines too.",
      "How subnational coverage differs.",
    ],
    wouldChange: [
      "Administrative and survey data compared side by side.",
      "Stock and supply logs.",
      "Subnational series."
    ]
  },
  {
    slug: "health-spending-the-latest-picture",
    eyebrow: "Health spending · 27 countries",
    title: "Health spending: Germany ends at 12.267 percent of GDP, Bangladesh at 2.17",
    description:
      "The median is 9.221 percent. Sixteen of 27 countries peaked in 2020 or 2021, and Canada now sits 1.708 points below its own peak.",
    h1: "How much of GDP goes to health in these 27 countries, and what changed?",
    shortAnswer:
      "In the latest reading, current health expenditure runs from 2.17 percent of GDP in Bangladesh to 12.267 in Germany, with a median of 9.221. Seventeen of 27 countries end above their first reading. Korea, Rep. rose most in relative terms, 27.63 percent from 6.798 to 8.677, while Ghana fell 13.08 percent from 3.39 to 2.947. Sixteen countries peaked in 2020 or 2021, and Canada is 1.708 points below its 2020 peak of 13.017.",
    tableCaption:
      "Current health expenditure as a share of GDP, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The range is a ratio, not a bill",
        paragraphs: [
          "Germany's 12.267 percent and Bangladesh's 2.17 percent are both shares of GDP. The denominator differs enormously, so the share says nothing about spending per person or the price of care in either country.",
          "Switzerland, at 11.691, sits third, and Spain's 9.221 is the median. A country can climb this table because its GDP shrank, not because its health bill grew."
        ]
      },
      {
        heading: "Most countries peaked before their latest reading",
        paragraphs: [
          "Twenty-two of 27 end below their own peak. Canada is 1.708 points below its 2020 peak of 13.017, Japan 1.583 below its 2022 peak of 12.323, and Spain 1.574 below its 2020 peak of 10.795.",
          "Sixteen peaked in 2020 or 2021. Chile, Finland, Brazil, Morocco and China are the five that end at their highest reading, so for most rows the peak column is not the latest column."
        ]
      },
      {
        heading: "What the share cannot show",
        paragraphs: [
          "It mixes public and private spending and records no outcomes. A country at 5 percent and one at 11 percent may differ in coverage, prices and who pays, and this series separates none of those.",
          "It also says nothing about efficiency. More spending per unit of GDP is not the same as more care delivered."
        ]
      }
    ],
    caveats: [
      "First readings are from 2016 or 2017; latest readings are from 2023 or 2024.",
      "Values are rounded national shares of GDP from the World Bank.",
      "GDP is the denominator, so a shrinking economy can raise the share without any increase in health spending.",
      "Public and private spending are combined; the series does not split them.",
      "Sixteen countries peak in 2020 or 2021; their peak is not a current level.",
      "The series reports spending, not why it changed.",
      "National averages hide differences in coverage and in who pays for care."
    ],
    definitions: [
      { term: "Current health expenditure", meaning: "Total spending on health as a share of GDP, including public and private sources." },
      { term: "Share of GDP", meaning: "Health spending divided by gross domestic product. The denominator is part of the number." },
      { term: "Peak", meaning: "The highest reading in each country's window, not a national record." }
    ],
    cannotAnswer: [
      "Whether more spending produces better health outcomes.",
      "How much of the spending is public and how much private.",
      "Why a country's share rose or fell."
    ],
    wouldChange: [
      "Health spending per person in constant dollars.",
      "A split between public and private financing.",
      "Outcome data such as maternal mortality or life expectancy read alongside it."
    ],
  },
  {
    slug: "maternal-mortality-who-moved-fastest",
    eyebrow: "Maternal mortality · 26 countries",
    title: "Maternal mortality: Australia's 66.67 percent fall is four deaths per 100,000",
    description:
      "Bangladesh fell 76 per 100,000, from 191 to 115, yet ranks only -39.79 percent. Only Brazil and Finland end above their first reading.",
    h1: "Who moved fastest in maternal mortality, and does the ranking match the size of the change?",
    shortAnswer:
      "By relative change, Australia leads at -66.67 percent, from 6 to 2 per 100,000 live births, which is a fall of four deaths. Bangladesh has the largest absolute fall, 76, from 191 to 115, ranked at -39.79 percent. Only Brazil (64 to 67) and Finland (7 to 8) end above their first reading, and Ghana remains highest at 234 in 2023.",
    tableCaption:
      "Maternal mortality ratio per 100,000 live births, sorted by relative change. Each row covers 2016 to 2023.",
    sortLabel: "Ranked by relative change in the maternal mortality ratio.",
    showPeak: true,
    sections: [
      {
        heading: "The ranking rewards a small base",
        paragraphs: [
          "Australia's 66.67 percent is four deaths per 100,000. Japan's -40 percent is two, from 5 to 3, and Israel's -33.33 percent is one, from 3 to 2. Bangladesh's -39.79 percent is 76 deaths.",
          "Ghana's -20.95 percent is a fall of 62, from 296 to 234. The percentage and the number of deaths tell different parts of the same story."
        ]
      },
      {
        heading: "Nine peaks in the first year, nine in 2021",
        paragraphs: [
          "Nine countries recorded their highest reading in 2016, the first year, and nine in 2021. Brazil peaked at 128 in 2021 and ends at 67, 61 below; Colombia peaked at 147 and ends at 59, 88 below; Indonesia peaked at 226 and ends at 140, 86 below.",
          "Bangladesh peaked at 194 in 2021 and ends at 115, 79 below. The latest reading is not the peak for most of the set."
        ]
      },
      {
        heading: "What a ratio per 100,000 births records",
        paragraphs: [
          "It is maternal deaths divided by live births, scaled to 100,000. A country with few births can move a long way on a handful of deaths, and a country with many births can move little on a large absolute change.",
          "The ratio is a national estimate. It does not say which women, regions or causes account for the deaths."
        ]
      }
    ],
    caveats: [
      "All rows cover 2016 to 2023, so the years are comparable.",
      "Values are rounded whole numbers per 100,000 live births.",
      "Small countries can move sharply on a handful of deaths.",
      "The ratio is not the lifetime risk of a woman dying in childbirth.",
      "Nine countries peak in 2016 and nine in 2021; a single peak year is not a trend.",
      "No explanation is given for the changes in the ratio.",
      "National averages hide differences by region, income and cause."
    ],
    definitions: [
      { term: "Maternal mortality ratio", meaning: "Maternal deaths per 100,000 live births in a period, as estimated by the source." },
      { term: "Relative change", meaning: "The absolute change divided by the first reading. It is unstable when the first reading is small." },
      { term: "Peak", meaning: "The highest reading in each country's window." }
    ],
    cannotAnswer: [
      "How many maternal deaths occurred, since the ratio hides the number of births.",
      "Why nine countries peaked in 2021.",
      "How the ratio differs by region or income group within a country."
    ],
    wouldChange: [
      "Counts of maternal deaths and live births rather than a ratio.",
      "Subnational breakdowns.",
      "Cause-of-death data."
    ],
  },
  {
    slug: "population-the-latest-picture",
    eyebrow: "Population · 47 countries",
    title: "Population: India ends at 1,463.866 million, and only three countries shrank",
    description:
      "Ireland is smallest at 5.484 million. Uganda grew fastest in relative terms at 23.62 percent, while Japan, Poland and Italy declined.",
    h1: "How large are these 47 populations, and which ones are shrinking?",
    shortAnswer:
      "India is largest at 1,463.866 million in 2025 and China second at 1,406.585, while Ireland is smallest at 5.484. The median is 51.385 million. Uganda grew fastest in relative terms, 23.62 percent from 41.566 to 51.385, and India added the most people, 89.206 million. Only Japan (down 3.444 million), Poland (down 1.539) and Italy (down 0.962) end below their first reading.",
    tableCaption: "Population in millions, latest reading, largest first. All rows compare 2018 with 2025.",
    sortLabel: "Sorted by latest reading, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The top of the list is not the fastest growth",
        paragraphs: [
          "India and China hold the two largest populations, 1,463.866 and 1,406.585 million. The United States is third at 341.785. None of the three is the fastest grower: India rose 6.49 percent and China 0.27, while Uganda rose 23.62 and Tanzania 22.82."
        ]
      },
      {
        heading: "Three declines and one turn",
        paragraphs: [
          "Japan, Poland and Italy are the only countries with a lower latest reading than first. Japan falls every year from 126.811 in 2018 to 123.367 in 2025.",
          "China is not a decline over the window, but its 2021 peak of 1,412.36 is 5.775 million above its 2025 level. Thailand is 0.115 below its 2022 peak and Korea 0.152 below its 2020 peak."
        ]
      },
      {
        heading: "What a population total is",
        paragraphs: [
          "It is a mid-year estimate of everyone counted as resident, not a count of citizens. It says nothing about age structure, and a stable total can hide a shrinking working-age group and a growing older one.",
          "Births, deaths and migration are not separated here, so the total cannot say why a country grew or shrank."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Values are estimates in millions, rounded to about one decimal place.",
      "Estimates are revised after censuses and register updates.",
      "Births, deaths and migration are not shown, and no cause is attributed to any change.",
      "Three countries fell; the rest rose in this set.",
      "A national total hides age structure and regional differences.",
      "The 47 countries here are a sample of the world population."
    ],
    definitions: [
      { term: "Population", meaning: "Total resident population at mid-year, in millions, as reported by the source." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." },
      { term: "Peak", meaning: "The highest reading in each country's window. China's is 2021, not 2025." }
    ],
    cannotAnswer: [
      "How old or young a population is.",
      "Whether a rise came from births, longer lives or migration.",
      "What a population will be after 2025."
    ],
    wouldChange: [
      "Age pyramids and dependency ratios.",
      "Birth, death and migration components.",
      "A longer window that shows whether a turn persists."
    ],
  },
  {
    slug: "urban-share-the-latest-picture",
    eyebrow: "Urban population share · 25 countries",
    title: "Urban share: Argentina is 92.352 percent urban, Bangladesh 33.24",
    description:
      "Twenty-four of 25 countries became more urban between 2018 and 2025. Israel is the only decline, 0.067 points. Bangladesh rose fastest in relative terms, 8.92 percent.",
    h1: "How urban are these 25 countries, and what does the share hide?",
    shortAnswer:
      "In 2025 the share runs from 33.24 percent in Bangladesh to 92.352 in Argentina, with a median of 80.515. Twenty-four of 25 countries rose and Israel fell 0.067 points, from 91.646 to 91.578. Bangladesh also had the largest relative rise, 8.92 percent, while Switzerland added the most points, 6.435, from 79.292 to 85.727.",
    tableCaption: "Urban population as a share of total population, 2025, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "Level and change point at different countries",
        paragraphs: [
          "Argentina has the highest share, 92.352 percent, but moved only 0.584 points, or 0.64 percent. Bangladesh has the lowest, 33.24, and the fastest relative rise, 8.92 percent.",
          "Egypt is second lowest at 42.904 and moved 0.447 points, 1.05 percent. Switzerland moved 6.435 points, more than any other country, and still sits below eight countries."
        ]
      },
      {
        heading: "The single decline",
        paragraphs: [
          "Israel is the only country whose latest share is below its first, 91.646 to 91.578. Its low point is 91.498 in 2022, so the series wobbles by a few hundredths of a point rather than falling steadily.",
          "A change that small can sit within revisions and within differences in how urban is defined. It should not be read as a country becoming less urban in any strong sense."
        ]
      },
      {
        heading: "What the share means",
        paragraphs: [
          "Urban is a national classification, not a fixed physical measure. A settlement counted as urban in one country may be counted as rural in another, so the levels are not strictly comparable across borders.",
          "The share also says nothing about services, housing or congestion inside cities. It counts where people are, not how they live."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Values are rounded national estimates.",
      "Each country defines urban by its own criteria, so levels are not strictly comparable.",
      "Twenty-four countries rose and Israel fell 0.067 points.",
      "A rising share can reflect urban growth or rural decline; the series does not separate them.",
      "The source gives no cause for the shifts in population.",
      "National averages hide the size and distribution of cities."
    ],
    definitions: [
      { term: "Urban population share", meaning: "The share of the total population living in areas the national authority classifies as urban." },
      { term: "Percentage points", meaning: "The arithmetic difference between two shares. Switzerland's 6.435 point rise is also an 8.12 percent relative rise." },
      { term: "Peak", meaning: "The highest reading in each country's window, 2018 for Israel." }
    ],
    cannotAnswer: [
      "Whether city residents have better services or housing.",
      "What drove a country's share up or down.",
      "How large or how dense its cities are."
    ],
    wouldChange: [
      "A harmonized definition of urban across countries.",
      "City-level population data rather than one national share.",
      "Migration and natural increase separated."
    ],
  },
  {
    slug: "business-density-the-latest-picture",
    eyebrow: "New business density · 25 countries",
    title: "New business density: 19.191 registrations per 1,000 people in the UK, 0.065 in Bangladesh",
    description:
      "Egypt's 317.01 percent rise is the largest relative move, from 0.0635 to 0.265. Denmark fell 30.57 percent.",
    h1: "How many new businesses are registered per person, and where is the gap widest?",
    shortAnswer:
      "In the latest reading the count runs from 0.065 new registrations per 1,000 people in Bangladesh to 19.191 in the United Kingdom, with a median of 3.09. Eighteen of 25 countries rose. Egypt had the largest relative rise, 317.01 percent, from 0.0635 to 0.265, while Denmark fell 30.57 percent from 9.864 to 6.849. The UK also added the most in absolute terms, 4.187.",
    tableCaption: "New business registrations per 1,000 people, latest reading, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "Three countries sit far above the median",
        paragraphs: [
          "The United Kingdom (19.191), Australia (18.061) and China (15.591) are far above the median of 3.09. Bangladesh (0.065), India (0.175) and Egypt (0.265) sit at the other end.",
          "The spread is a reminder that the count is a ratio of registrations to people, not a ranking of how easy it is to do business."
        ]
      },
      {
        heading: "Big percentages come from small bases",
        paragraphs: [
          "Egypt's 317.01 percent is an increase of 0.201 registrations per 1,000 people, from 0.0635 to 0.265. Indonesia's 190.61 percent is 0.619, and Brazil's 139.79 percent is 3.886.",
          "Ranked by the size of the increase rather than its percentage, the UK leads with 4.187, then Brazil with 3.886 and Chile with 3.031. The two rankings disagree."
        ]
      },
      {
        heading: "What a registration count records",
        paragraphs: [
          "It counts formal company registrations, not every enterprise. Informal and unregistered businesses are outside it, and a country with a low count may have many unregistered firms rather than few firms.",
          "The count also depends on what the register covers and on the population in the denominator. Neither is shown here."
        ]
      }
    ],
    caveats: [
      "Windows differ by country: first years run from 2015 to 2017, latest years from 2022 to 2024.",
      "Values are rounded registrations per 1,000 people.",
      "Registers cover formal companies only; informal businesses are not counted.",
      "Registration rules and register coverage differ by country.",
      "The count does not record whether a business survives.",
      "The counts do not explain why registration rates moved.",
      "The 25 countries here are a sample of registries."
    ],
    definitions: [
      { term: "New business density", meaning: "Newly registered businesses in a year per 1,000 people, as reported by the source." },
      { term: "Formal registration", meaning: "An entry in the company register. It is not the same as every business that exists." },
      { term: "Relative change", meaning: "The change divided by the first reading. Small first readings produce large percentages." }
    ],
    cannotAnswer: [
      "How many of these businesses survived.",
      "How large the informal sector is.",
      "Why registrations rose or fell in a country."
    ],
    wouldChange: [
      "Business survival rates.",
      "Survey data on informal enterprises.",
      "Harmonized register coverage across countries."
    ],
  },
  {
    slug: "electricity-use-the-latest-picture",
    eyebrow: "Electric power use · 25 countries",
    title: "Electric power use: Finland at 15,056.932 kWh per person, Kenya at 195.294",
    description:
      "Nine of 25 countries ended lower than they started. China added 2,466.694 kWh, the largest absolute rise; Germany fell 11.09 percent.",
    h1: "How much electricity does each person use, and where did the level diverge?",
    shortAnswer:
      "The latest reading runs from 195.294 kWh per person in Kenya to 15,056.932 in Finland, with a median of 5,336.607. Sixteen of 25 countries rose. China added the most, 2,466.694 kWh, from 4,571.042 to 7,037.737, and Germany fell the most in relative terms, 11.09 percent, from 6,815.821 to 6,060.06. Canada is second highest at 14,654.64 but 914.909 below its 2018 peak.",
    tableCaption: "Electric power consumption in kWh per person, latest reading, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The highest level is not the fastest riser",
        paragraphs: [
          "Finland is highest and fell 4.74 percent. Canada is second and fell 5.88. Korea, Rep. is third at 12,071.322 and rose 6.66 percent. China is eighth at 7,037.737 and rose 53.96 percent, the second largest relative rise.",
          "Indonesia rose 69.1 percent, the largest, from 952.77 to 1,611.123, and still sits below eighteen countries."
        ]
      },
      {
        heading: "Nine countries ended lower",
        paragraphs: [
          "Germany fell 11.09 percent, Belgium 10.13 and Canada 5.88. For these three, the first year is also the peak, so the latest reading is the lowest in the window.",
          "Others rose from low levels: Ghana 46.24 percent, Bangladesh 43.28 and India 33.18. Their latest values, 597.896, 632.096 and 1,222.832, remain far below Finland's."
        ]
      },
      {
        heading: "What kWh per person averages over",
        paragraphs: [
          "It divides total consumption by population, so it mixes households, industry, offices and losses in the grid. Two countries with the same number can have very different access and very different economies.",
          "It is also not the same as electricity access: a country can have near-universal access and low consumption, or high consumption concentrated in industry."
        ]
      }
    ],
    caveats: [
      "Windows differ by country: first years are 2017 or 2018, latest years are 2024 or 2025.",
      "Values are rounded averages in kWh per person.",
      "Per-capita consumption hides industry, households and grid losses.",
      "Nine of 25 countries end below their first reading.",
      "Consumption is not access, reliability or price.",
      "The series gives no reason for the change in consumption.",
      "The 25 countries here are a sample of grids."
    ],
    definitions: [
      { term: "Electric power consumption per capita", meaning: "Total electricity consumed divided by population, in kilowatt-hours." },
      { term: "Peak", meaning: "The highest reading in each country's window; for nine countries it is the first year." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "How much power goes to industry rather than households.",
      "Whether everyone has access or reliable supply.",
      "Why consumption rose or fell."
    ],
    wouldChange: [
      "A sector split of consumption.",
      "Access, outage and price data.",
      "Population revisions."
    ],
  },
  {
    slug: "energy-use-the-latest-picture",
    eyebrow: "Energy use · 25 countries",
    title: "Energy use: Canada is highest at 7,119.377 kg of oil equivalent per person",
    description:
      "Eighteen of 25 countries used less per person at the end. Canada lost 1,069.013 and Germany 23.62 percent, while Indonesia rose 34.05 percent.",
    h1: "How much energy does each person use, and where did it fall?",
    shortAnswer:
      "Latest energy use runs from 288.333 kg of oil equivalent per person in Bangladesh to 7,119.377 in Canada, with a median of 2,442.937. Eighteen of 25 countries fell. Canada lost the most, 1,069.013, and Germany the largest share, 23.62 percent. Indonesia rose 34.05 percent from 760.78 to 1,019.844, the largest relative rise.",
    tableCaption: "Energy use per person in kg of oil equivalent, latest reading, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "Falling almost everywhere",
        paragraphs: [
          "Eighteen of 25 countries end lower. Canada remains highest at 7,119.377 but lost 1,069.013, and Germany fell 888.813 to 2,874.383, a 23.62 percent drop. The United Kingdom fell 21.2 percent to 2,095.412.",
          "The median of 2,442.937 is Israel's reading, which fell only 38.579."
        ]
      },
      {
        heading: "Rising from low levels",
        paragraphs: [
          "Indonesia rose 34.05 percent, China 32.98 and India 20.09. Even after those rises, their latest readings of 1,019.844, 2,946.807 and 776.537 are below Canada's 7,119.377 and Finland's 5,647.367.",
          "Ghana and Bangladesh also rose, 12.47 and 9.85 percent, and remain the two lowest at 394.919 and 288.333."
        ]
      },
      {
        heading: "What kg of oil equivalent measures",
        paragraphs: [
          "It puts different fuels on one common energy scale, so it measures the quantity of energy, not its price, source or cleanliness. A country can use a lot of energy and emit little, or the reverse.",
          "It is also an average per person. It hides industry, transport and households, and it does not say who has access to modern energy."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "Values are rounded kg of oil equivalent per person.",
      "The unit aggregates different fuels and does not show the mix.",
      "Per-capita averages hide industry, transport and households.",
      "Eighteen of 25 countries end lower.",
      "The series gives no reason for the change in energy use.",
      "The 25 countries here are a sample of energy systems."
    ],
    definitions: [
      { term: "Energy use per capita", meaning: "Primary energy use divided by population, in kilograms of oil equivalent." },
      { term: "Kg of oil equivalent", meaning: "A common unit that converts different fuels to the energy in one kilogram of oil." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "What fuels make up the total.",
      "Whether the energy is clean or affordable.",
      "Why a country's use rose or fell."
    ],
    wouldChange: [
      "A fuel mix breakdown.",
      "Sector-level consumption.",
      "Prices and efficiency data."
    ],
  },
  {
    slug: "labour-force-participation-the-latest-picture",
    eyebrow: "Labor force participation · 25 countries",
    title: "Labor force participation: Indonesia ends at 67.965 percent, Egypt at 44.568",
    description:
      "India gained the most, 3.176 points, and Ghana lost 6.758. Thirteen of 25 countries ended lower than they started.",
    h1: "Who participates in the labor force, and which countries moved most?",
    shortAnswer:
      "The latest rate runs from 44.568 percent in Egypt to 67.965 in Indonesia, with a median of 61.913. Twelve of 25 countries rose. India gained the most in relative terms, 6.05 percent, and in points, 3.176, to 55.658, while Ghana lost 6.758 points to 58.524. Denmark rose 3.029 points to 64.935.",
    tableCaption: "Labor force participation rate in percent, latest reading, highest first.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "Level and change disagree",
        paragraphs: [
          "Indonesia has the highest rate but moved 0.313 points, or 0.46 percent. Egypt has the lowest at 44.568 and rose 1.269 points. India sits in the middle of the table at 55.658 and had the largest rise.",
          "Ghana fell the most, 6.758 points, from 65.282 to 58.524. Switzerland fell 1.828 points and remains second at 66.747."
        ]
      },
      {
        heading: "The 2020 dip is visible in most rows",
        paragraphs: [
          "In 2020, Argentina fell to 56.023, Chile to 56.358 and Brazil to 60.479, their lowest readings in the window. Most countries recovered part of that fall but not all: 13 of 25 end below their first reading.",
          "Chile is still 0.903 points below its 2018 rate and Brazil 1.362 below."
        ]
      },
      {
        heading: "What the participation rate counts",
        paragraphs: [
          "It is the share of the working-age population that is either employed or actively looking for work. It is not an employment rate, and a fall can mean fewer people looking rather than fewer people working.",
          "It hides differences by sex, age and education, which can be large within one national average."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Values are rounded national rates from the source.",
      "Participation is not employment; people without work who are not looking are excluded.",
      "Definitions and survey methods differ by country.",
      "Thirteen of 25 countries end below their first reading.",
      "The rate does not explain why participation moved.",
      "National averages hide differences by sex and age."
    ],
    definitions: [
      { term: "Labor force participation rate", meaning: "The share of the working-age population that is employed or actively seeking work." },
      { term: "Labor force", meaning: "People with work plus people without work who are available and looking." },
      { term: "Peak", meaning: "The highest reading in each country's window." }
    ],
    cannotAnswer: [
      "Whether the people who entered the labor force found work.",
      "How wages, hours or job quality changed.",
      "Why participation rose or fell."
    ],
    wouldChange: [
      "Rates split by sex and age.",
      "The employment-to-population ratio alongside it.",
      "Hours worked and wage data."
    ],
  },
  {
    slug: "electricity-access-where-it-falls-short",
    eyebrow: "Electricity access · 25 countries",
    title: "Electricity access: Ghana ends at 91.9 percent while most countries report 100",
    description:
      "A rounded 100 does not mean every household has reliable power. Ghana rose from 79 to 91.9, Bangladesh from 88 to 99.5.",
    h1: "What does 100 percent electricity access actually mean?",
    shortAnswer:
      "Seventeen of 25 countries report 100 percent access in 2024, so the story is really about the eight that do not. Ghana is lowest at 91.9, up from 79, followed by Argentina at 98.4, Colombia at 98.9 and Chile at 99. Bangladesh rose from 88 to 99.5 and India from 91.8 to 99.9. A reading of 100 is rounded: it does not show whether power is reliable, affordable or available all day.",
    tableCaption:
      "Electricity access in percent, latest reading, highest first. Countries below 100 appear at the bottom.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The countries below 100",
        paragraphs: [
          "Eight countries are below 100 in 2024: Ghana 91.9, Argentina 98.4, Colombia 98.9, Chile 99, Bangladesh 99.5, Brazil 99.8, India 99.9 and Indonesia 99.9.",
          "Ghana rose 12.9 points from 79 and is still last. India and Indonesia both end at 99.9, close to the ceiling but not at it."
        ]
      },
      {
        heading: "A rounded ceiling hides reliability and quality",
        paragraphs: [
          "A value of 100 usually means the share is at or above 99.5 after rounding, and it counts access to a source, not uninterrupted supply. Hours of service, voltage, outages and cost are outside the measure.",
          "Argentina shows why the ceiling should not be read as a guarantee: it reported 100 every year from 2017 to 2023 and 98.4 in 2024. Chile reported 100 from 2018 to 2023 and 99 in 2024. Brazil reported 100 in 2022 and 99.8 in 2024."
        ]
      },
      {
        heading: "What the share does not say",
        paragraphs: [
          "It says nothing about how much electricity anyone uses, or about who is without it inside a country that averages 100. A household with a connection and a household with a few hours a day count the same.",
          "The series is also a modelled estimate, not a meter reading on every home."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "Values are rounded shares of the population with access to electricity.",
      "Seventeen countries report 100; that is a rounded ceiling, not proof of universal reliable supply.",
      "Access means a source of electricity, not hours, quality or affordability.",
      "Argentina, Chile and Brazil each dropped below 100 in 2024 after earlier 100 readings.",
      "The source gives no reason for the remaining gaps.",
      "National averages hide who within a country lacks access."
    ],
    definitions: [
      { term: "Electricity access", meaning: "The share of the population with access to electricity, as estimated by the source." },
      { term: "Rounded ceiling", meaning: "A reported 100 can stand for a value that rounds to 100. It does not guarantee every household is connected." },
      { term: "Peak", meaning: "The highest reading in each country's window." }
    ],
    cannotAnswer: [
      "Whether the power supply is reliable or affordable.",
      "Who inside a country lacks access.",
      "How much electricity each household uses."
    ],
    wouldChange: [
      "Outage and hours-of-supply data.",
      "Household survey data on cost and quality.",
      "Consumption per person read alongside access."
    ],
  },
  {
    slug: "extreme-poverty-the-latest-picture",
    eyebrow: "Extreme poverty · 34 countries",
    title: "Extreme poverty: Nigeria is at 41.8 percent, the median country at 0.7",
    description:
      "Three countries sit above 5 percent: Nigeria, South Africa and the Philippines. Twenty-three end at 1 percent or less.",
    h1: "How high is extreme poverty in these 34 countries, and how concentrated is it?",
    shortAnswer:
      "In the latest reading the headcount ratio at USD 3.00 a day runs from 0 in China, Thailand and Malaysia to 41.8 percent in Nigeria, with a median of 0.7. South Africa follows at 17.4 and the Philippines at 5.3; no other country is above 5. Twenty-three of the 34 end at 1 percent or less. The largest absolute falls are India's 48.3 points and South Africa's 27.2.",
    tableCaption:
      "Headcount ratio at USD 3.00 a day in percent, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "A long tail below three countries",
        paragraphs: [
          "Nigeria (41.8), South Africa (17.4) and the Philippines (5.3) are the only countries above 5 percent. The next are Indonesia at 3.7 and Brazil at 3. The median is 0.7.",
          "Germany is the largest relative increase, from 0.1 to 0.7 percent, 600 percent, and Sweden rose from 0.4 to 0.8. At these levels a tenth of a point is a large percentage."
        ]
      },
      {
        heading: "Zeros are rounded zeros",
        paragraphs: [
          "China, Thailand and Malaysia end at 0, but that is a rounded reading, not proof that nobody lives below the line. Twenty-three countries end at 1 percent or less, where rounding matters most.",
          "Windows differ enormously. India runs from 1983 to 2023, Nigeria from 1992 to 2022, and Indonesia from 2022 to 2025. A comparison across rows is a comparison across different decades."
        ]
      },
      {
        heading: "What a headcount ratio measures",
        paragraphs: [
          "It is the share of the population below a fixed line, here USD 3.00 a day. It says how many are below, not how far below, and it ignores everyone just above the line.",
          "It is also a survey-based national estimate. The set holds countries with notes, not every country, so the median describes this sample only."
        ]
      }
    ],
    caveats: [
      "Windows differ by country: first years run from 1983 to 2022, latest years from 2020 to 2025.",
      "Values are rounded official shares; 0 means a rounded zero.",
      "The line is USD 3.00 a day. A national or USD 2.15 line would give different levels.",
      "Twenty-three countries end at 1 percent or less, where rounding dominates.",
      "The headcount does not explain why poverty changed.",
      "Survey years differ, so countries are not compared at the same time.",
      "National averages hide differences within countries."
    ],
    definitions: [
      { term: "Headcount ratio at USD 3.00 a day", meaning: "The share of the population living below USD 3.00 a day, as reported by the World Bank." },
      { term: "Latest reading", meaning: "The most recent observation in each country's note. The year differs by country." },
      { term: "Peak", meaning: "The highest reading in each country's window." }
    ],
    cannotAnswer: [
      "How far below the line people live.",
      "Whether the same people stayed poor between surveys.",
      "What caused a country's rate to rise or fall."
    ],
    wouldChange: [
      "A different poverty line.",
      "Subnational data.",
      "Consistent survey years across countries."
    ],
  },
  {
    slug: "exports-the-latest-picture",
    eyebrow: "Exports · 40 countries",
    title: "Exports: France leads at 1.124 trillion USD while Uganda ends at 0.013",
    description: "Thirty-nine of 40 countries ended at or above their first reading. Ireland more than doubled to 1.011 trillion USD, and the median latest value is 0.33.",
    h1: "Which countries export the most, and how different are the years behind the numbers?",
    shortAnswer: "In the latest reading, exports run from 0.013 trillion USD in Uganda to 1.124 in France, with a median of 0.33 across 40 countries. Thirty-nine of the 40 ended at or above their first reading; Sri Lanka is the one flat row after rounding, 0.0203 to 0.021. Relative change is led by Uganda, up 166 percent from 0.005 to 0.013, then Tanzania at 103.57 percent and Ireland at 102.75 percent, from 0.499 to 1.011.",
    tableCaption: "Exports of goods and services in trillions of current US dollars, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The top of the table is a small group",
        paragraphs: [
          "France ends at 1.124 trillion USD, ahead of the Netherlands at 1.075 and Singapore at 1.074. Ireland follows at 1.011, and the median across the 40 countries is 0.33.",
          "At the other end, Uganda ends at 0.013, Tanzania at 0.017 and Kenya at 0.021. Uganda's 0.008 gain is a 166 percent rise; France's 0.209 gain is 22.77 percent."
        ]
      },
      {
        heading: "Most rows end at their highest reading",
        paragraphs: [
          "For most countries the latest value is also the peak. Canada is an exception: it peaked at 0.742 in 2022 and ends at 0.727. Norway peaked at 0.331 in 2022 and ends at 0.241.",
          "A rise over the whole window is not a rise every year. The trough years differ by country, and a latest reading is one point in time."
        ]
      },
      {
        heading: "What a dollar export total does not show",
        paragraphs: [
          "The values are current US dollars, so they mix volume with prices and exchange rates. A country can export more goods and record fewer dollars if prices fall or its currency weakens.",
          "The total also says nothing about what is exported, who captures the value, or how much of it is imported components."
        ]
      }
    ],
    caveats: [
      "Ghana starts in 2017 and ends in 2024; every other row starts in 2018 and ends in 2025.",
      "Values are in trillions of current US dollars, not adjusted for inflation or purchasing power.",
      "A change in the dollar total can come from prices, exchange rates or volumes, which the series does not separate.",
      "Relative change is unstable at small bases: Uganda's 166 percent is 0.008 trillion USD.",
      "Exports of goods and services are one component of GDP, not a measure of the whole economy.",
      "The series gives no reason for any country's rise or fall.",
      "The 40 countries are a sample of world trade, not every exporter."
    ],
    definitions: [
      { term: "Exports of goods and services", meaning: "The value of goods and services sold to the rest of the world, in current US dollars." },
      { term: "Current US dollars", meaning: "Values converted at market exchange rates without removing price inflation." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent. A small first reading produces a large percentage." }
    ],
    cannotAnswer: [
      "Whether the volume of exports grew, since prices and exchange rates are inside the dollar total.",
      "What caused a country's exports to rise or fall.",
      "How exports are split across industries, firms or destination countries."
    ],
    wouldChange: [
      "A volume or constant-price series.",
      "Exports broken down by product and trading partner.",
      "Exports as a share of GDP, to compare countries of very different size."
    ]
  },
  {
    slug: "imports-the-latest-picture",
    eyebrow: "Imports · 47 countries",
    title: "Imports: the United States ends at 4.114 trillion USD, Tanzania and Uganda at 0.018",
    description: "Forty-six of 47 countries ended at or above their first reading. Sri Lanka is the exception, down 7.09 percent, while Uganda rose 150.7 percent from the smallest base.",
    h1: "How large are these import bills, and which country ended lower than it started?",
    shortAnswer: "In the latest reading, imports run from 0.018 trillion USD in Tanzania and Uganda to 4.114 in the United States, with a median of 0.36 across 47 countries. Forty-six of the 47 rose; Sri Lanka fell 7.09 percent, from 0.0268 to 0.025. Uganda had the largest relative rise, 150.7 percent, from 0.0071 to 0.018, and the United States the largest absolute gain, 1.182.",
    tableCaption: "Imports of goods and services in trillions of current US dollars, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The largest bills sit far above the median",
        paragraphs: [
          "The United States ends at 4.114 trillion USD, China at 3.292 and Germany at 1.923, against a median of 0.36.",
          "The lowest readings are 0.018 in Tanzania and Uganda, followed by Sri Lanka at 0.025. Size and openness both shape an import bill, and this series separates neither."
        ]
      },
      {
        heading: "Relative gains are largest at the bottom",
        paragraphs: [
          "Uganda's 150.7 percent is a gain of 0.011, from 0.0071 to 0.018. Viet Nam rose 90.51 percent, Ireland 88.77 and Tanzania 76.47.",
          "Ranked by dollars added, the order changes: the United States added 1.182, China 0.728 and Germany 0.438."
        ]
      },
      {
        heading: "What the total leaves out",
        paragraphs: [
          "Imports include intermediate, capital and consumer goods, and some value is re-exported. A larger total is not by itself a worse outcome.",
          "India's row starts in 2022, not 2018, so its 9.61 percent covers a much shorter window than most."
        ]
      }
    ],
    caveats: [
      "India starts in 2022; the United States starts in 2017 and ends in 2024; most other rows run from 2018 to 2025.",
      "The figures are trillions of current US dollars, so neither inflation nor price differences between countries are removed.",
      "Imports are recorded in dollars, so prices and exchange rates are inside the total.",
      "India's window is three years, much shorter than the rest, so its percentage is not comparable in duration.",
      "A rise in imports can reflect growth, a weaker currency or re-exports; the series separates none of them.",
      "The series gives no cause for any change.",
      "The 47 countries are a sample of world trade, not every importer."
    ],
    definitions: [
      { term: "Imports of goods and services", meaning: "The value of goods and services bought from the rest of the world, in current US dollars." },
      { term: "Current US dollars", meaning: "Values converted at market exchange rates without removing price inflation." },
      { term: "Median", meaning: "The middle value when the 47 latest readings are ordered. Half sit above it and half below." }
    ],
    cannotAnswer: [
      "Whether a larger import bill reflects more goods, higher prices or a weaker currency.",
      "What caused a country's imports to rise or fall.",
      "How imports affect domestic producers or consumers."
    ],
    wouldChange: [
      "Constant-price or volume data.",
      "An import breakdown by product and use.",
      "Imports as a share of GDP."
    ]
  },
  {
    slug: "household-consumption-the-latest-picture",
    eyebrow: "Household consumption · 47 countries",
    title: "Household consumption: the United States ends at 19.896 trillion USD, Uganda at 0.04",
    description: "Forty-five of 47 countries ended above their first reading. Japan fell 17.71 percent and Korea 0.24, while Turkiye rose 107.11 percent.",
    h1: "How large is household consumption, and which two countries ended lower?",
    shortAnswer: "Latest household consumption runs from 0.04 trillion USD in Uganda to 19.896 in the United States, with a median of 0.341 across 47 countries. Forty-five of the 47 ended above their first reading; Japan fell 17.71 percent, from 2.702 to 2.224, and Korea 0.24 percent, from 0.901 to 0.899. Turkiye rose most in relative terms, 107.11 percent, from 0.422 to 0.874.",
    tableCaption: "Household consumption expenditure in trillions of current US dollars, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The largest consumers dominate the level",
        paragraphs: [
          "The United States ends at 19.896 trillion USD, China at 7.486 and Germany at 2.687. The median is 0.341, and Uganda's 0.04 is the smallest reading.",
          "A high total mostly reflects a large population and a large economy. The series is not adjusted for either."
        ]
      },
      {
        heading: "Two declines among forty-five rises",
        paragraphs: [
          "Japan falls from 2.702 to 2.224, a loss of 0.479, and ends at its lowest reading in the window. Korea moves from 0.901 to 0.899, a change of 0.002.",
          "Poland rose 70.81 percent, a gain of 0.249, while Uganda rose 69.75 percent, a gain of 0.017. The percentages are close; the dollar gains are not."
        ]
      },
      {
        heading: "What the aggregate measures",
        paragraphs: [
          "It covers household and nonprofit spending on goods and services, not government spending or investment.",
          "Because it is a national total in current dollars, it says nothing about spending per person or what a typical household can afford."
        ]
      }
    ],
    caveats: [
      "Four rows start in 2017 and end in 2024, including the United States, China and Japan; the rest run from 2018 to 2025.",
      "Household consumption is measured in current US dollars, with no adjustment for inflation or cross-country prices.",
      "Household consumption is a national total, not spending per person.",
      "It includes nonprofits serving households, not only families.",
      "Two countries end lower; the other forty-five rose.",
      "The series gives no cause for the changes.",
      "The 47 countries are a sample, not every economy."
    ],
    definitions: [
      { term: "Household consumption expenditure", meaning: "Spending by households and nonprofits on goods and services, in current US dollars." },
      { term: "Current US dollars", meaning: "Values converted at market exchange rates without removing price inflation." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "Whether a typical household is better off, since the total is not per person.",
      "What caused a country's consumption to rise or fall.",
      "How spending is distributed across income groups."
    ],
    wouldChange: [
      "Consumption per person, adjusted for prices.",
      "A breakdown by goods, services and durables.",
      "Distributional data such as median household income."
    ]
  },
  {
    slug: "hospital-beds-the-latest-picture",
    eyebrow: "Hospital beds · 26 countries",
    title: "Hospital beds: Korea ends at 12.81 per 1,000 people, Ghana at 0.69 in 2015",
    description: "The latest readings span 2015 to 2023, so the ranking compares different years. Sixteen of 26 countries ended below their first reading.",
    h1: "How many hospital beds does each country have, and how comparable are the years?",
    shortAnswer: "Latest hospital beds run from 0.69 per 1,000 people in Ghana, dated 2015, to 12.81 in Korea, dated 2022, with a median of 3.06 across 26 countries. Sixteen ended below their first reading. Indonesia rose most in relative terms, 41.24 percent, from 0.97 to 1.37, while Ghana fell 55.97 percent, from 1.567 in 1985 to 0.69 in 2015.",
    tableCaption: "Hospital beds per 1,000 people, latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The latest column mixes years",
        paragraphs: [
          "Korea (2022), Japan (2022) and Germany (2023) sit at the top with recent readings. Ghana's 0.69 is from 2015, Egypt's 1.06 from 2021 and Colombia's 1.7 from 2020. A ranking by level is partly a ranking by date.",
          "Ghana's 0.69 is its lowest reading in the window, but the window starts in 1985 at 1.567. Country rows describe different periods, not one moment."
        ]
      },
      {
        heading: "Most rows lost beds, a few gained",
        paragraphs: [
          "Sixteen of 26 ended lower. Finland fell from 4.28 to 2.61 and Argentina from 4.95 to 3.36, while Indonesia gained 0.4, China 1.58 and Korea 1.19.",
          "Percentages and absolute changes disagree: Ghana's 55.97 percent is 0.877 beds, China's 39.01 percent is 1.58."
        ]
      },
      {
        heading: "What a bed count measures",
        paragraphs: [
          "It is a stock of inpatient beds per 1,000 residents, not occupancy, staffing or quality. A bed without enough nurses is not the same resource as a staffed one.",
          "Facility definitions also differ: what counts as a hospital bed may not be the same across countries."
        ]
      }
    ],
    caveats: [
      "Latest years span 2015 to 2023; Ghana's is 2015 and Germany's 2023.",
      "First years span 1985 to 2016, so Ghana's percentage covers three decades, not a few years.",
      "Values are beds per 1,000 people, a stock at a point in time.",
      "Sixteen of 26 countries end below their first reading.",
      "Beds are not staff, equipment or quality of care.",
      "The series gives no cause for any change.",
      "A national average hides urban and rural differences."
    ],
    definitions: [
      { term: "Hospital beds", meaning: "Inpatient hospital beds per 1,000 people, as reported by the source." },
      { term: "Stock", meaning: "A quantity at one date, like beds, rather than a flow, like admissions." },
      { term: "Relative change", meaning: "The change divided by the country's first bed count, in percent. It is unstable when that count is small." }
    ],
    cannotAnswer: [
      "Whether the beds are staffed, equipped or used.",
      "What caused a country's bed count to rise or fall.",
      "How access differs inside a country."
    ],
    wouldChange: [
      "Bed occupancy and staffing data.",
      "Admissions and length of stay.",
      "A common year for every country."
    ]
  },
  {
    slug: "renewable-electricity-who-moved-fastest",
    eyebrow: "Renewable electricity · 25 countries",
    title: "Renewable electricity: Israel's 381.18 percent rise is a 6.045 point gain",
    description: "Denmark added the most points, 23.081, while Israel led the percentage table. Ghana lost 30.034 points.",
    h1: "Who moved fastest in renewable electricity, and does the ranking match the size of the gain?",
    shortAnswer: "All 25 countries share the window 2014 to 2021. Israel rose 381.18 percent, from 1.586 to 7.631 percent of total output, the largest relative gain, but Denmark added the most in points, 23.081, from 55.878 to 78.959. Ghana fell furthest, 46.28 percent, from 64.901 to 34.867, and Austria remains highest at 79.911 despite a 2.629 point fall. Twenty countries ended above their 2014 share and five below.",
    tableCaption: "Renewable electricity output as a share of total output, sorted by relative change, highest first. All rows cover 2014 to 2021.",
    sortLabel: "Sorted by relative change from 2014 to 2021, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "A small base tops the percentage table",
        paragraphs: [
          "Israel's 6.045 point gain is smaller than Denmark's 23.081, the UK's 20.241, Finland's 14.35, Germany's 13.011 or Australia's 12.044, yet it ranks first because it starts from 1.586.",
          "The percentage ranks the base as much as the change. Denmark's 41.31 percent sits well below Israel's despite the largest absolute gain."
        ]
      },
      {
        heading: "The five declines",
        paragraphs: [
          "Ghana falls from 64.901 to 34.867, a loss of 30.034 points, far larger than Italy's 2.769 or Austria's 2.629. Austria still ends highest at 79.911.",
          "Argentina (-0.136) and Bangladesh (-0.005) finish almost unchanged. A fall in the share is not the same as a fall in renewable generation."
        ]
      },
      {
        heading: "What the share cannot tell you",
        paragraphs: [
          "It is renewable output divided by total output. A country can add renewable generation and see the share fall if total demand grows faster, or if hydro output drops.",
          "It also says nothing about capacity, emissions or the mix between hydro, wind and solar."
        ]
      }
    ],
    caveats: [
      "All rows cover 2014 to 2021, so the window is identical.",
      "The share is an output ratio, not a measure of installed capacity.",
      "A percentage change of a share is not a percentage change in generation.",
      "Israel's 381.18 percent starts from 1.586 percent, one of the smallest bases.",
      "Five countries end below their first reading; Ghana is 30.034 points lower.",
      "No cause is attributed to any change.",
      "The 25 countries are a sample, and hydro-heavy grids behave differently from wind-heavy ones."
    ],
    definitions: [
      { term: "Renewable electricity output", meaning: "Electricity from renewable sources as a share of total generation." },
      { term: "Share of total", meaning: "The denominator is total output, so the figure depends on non-renewable generation too." },
      { term: "Relative change", meaning: "Relative change here divides the point change by the 2014 share, so a tiny starting share can produce a huge percentage." }
    ],
    cannotAnswer: [
      "Whether absolute renewable generation grew.",
      "What the share implies for emissions.",
      "Why a country's share rose or fell."
    ],
    wouldChange: [
      "Total generation in terawatt-hours beside the share.",
      "Installed capacity and emissions.",
      "A later year of observations."
    ]
  },
  {
    slug: "fertility-who-moved-fastest",
    eyebrow: "Fertility · 25 countries",
    title: "Fertility: China's 43.57 percent fall is the largest, Bangladesh's 3.04 the smallest",
    description: "Every one of the 25 countries fell, so the table sorted by relative change starts with the least negative. Ghana remains highest at 3.344, China lowest at 1.013.",
    h1: "Who moved fastest in fertility, and what does the ranking hide?",
    shortAnswer: "Every one of the 25 countries ended below its first reading, so the table sorted by relative change starts with the smallest fall: Bangladesh, 3.04 percent, from 2.205 to 2.138. China fell most, 43.57 percent, from 1.795 to 1.013, followed by Argentina at 30.63 percent, 2.168 to 1.504. Ghana remains highest at 3.344 and China lowest at 1.013, with a median of 1.47.",
    tableCaption: "Births per woman, sorted by relative change, highest first. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by relative change from 2017 to 2024, highest first.",
    sections: [
      {
        heading: "All 25 fell, so the ranking is inverted",
        paragraphs: [
          "The first row is the country that changed least, not most. Bangladesh's 0.067 fall is the smallest; China's 0.782 is the largest."
        ]
      },
      {
        heading: "Percentages and births per woman disagree",
        paragraphs: [
          "Chile fell 27.06 percent, which is 0.423 births per woman, while Egypt fell 17.37 percent, which is 0.575. A lower percentage can mean a larger absolute fall when the base is higher.",
          "China's latest 1.013 is not its lowest: the trough is 0.999 in 2023. Argentina's trough is 1.482 in 2022 against a latest 1.504."
        ]
      },
      {
        heading: "What a period rate does not measure",
        paragraphs: [
          "It is a one-year summary of age-specific birth rates, not the completed family size of any cohort.",
          "It also does not predict population: migration and age structure matter, and no cause for the decline is given here."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024, so the window is identical.",
      "Every country fell, so the top of the table is the smallest decline, not the fastest rise.",
      "The rate is a period measure, not completed fertility for a cohort.",
      "Values are rounded to three decimals.",
      "Replacement level depends on mortality and the sex ratio; roughly two births per woman is a shorthand.",
      "No cause is attributed to the decline.",
      "The 25 countries are a sample, not a global total."
    ],
    definitions: [
      { term: "Total fertility rate", meaning: "The births per woman implied by one year's age-specific birth rates." },
      { term: "Replacement level", meaning: "The fertility needed to keep a population stable without migration, usually about two births per woman given current mortality." },
      { term: "Period measure", meaning: "A summary of one year's rates, not the family size any cohort completes." }
    ],
    cannotAnswer: [
      "What the population will be in future decades.",
      "Why fertility fell in any country.",
      "Whether any policy would change it."
    ],
    wouldChange: [
      "Age-specific fertility data.",
      "Cohort measures of completed fertility.",
      "Migration and population data for a projection."
    ]
  },
  {
    slug: "aging-who-moved-fastest",
    eyebrow: "Population aged 65+ · 25 countries",
    title: "Aging: Korea's 65+ share rose 40.65 percent, Japan's 5.82 from the highest base",
    description: "All 25 countries aged between 2018 and 2025. Korea added 5.876 points, while Japan added 1.649 from a latest 29.994 percent.",
    h1: "Who is aging fastest, and how does that differ from who is oldest?",
    shortAnswer: "Every one of the 25 countries raised its share of people aged 65 and over between 2018 and 2025. Korea rose fastest, 40.65 percent, from 14.454 to 20.33 percent, a gain of 5.876 points. Japan remains highest at 29.994 but rose only 5.82 percent, and the median latest share is 18.093.",
    tableCaption: "Share of the population aged 65 and above, sorted by relative change, highest first. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by relative change from 2018 to 2025, highest first.",
    sections: [
      {
        heading: "Level and speed are different rankings",
        paragraphs: [
          "Japan ends at 29.994 percent, Italy at 25.098 and Korea at 20.33. Ranked by relative change, Japan is last at 5.82 percent and Korea first at 40.65.",
          "A country can sit high and move slowly, or sit in the middle and move fast."
        ]
      },
      {
        heading: "Points and percentages disagree",
        paragraphs: [
          "Korea gained 5.876 points, China 3.395, Brazil 2.552, Italy 2.292 and Colombia 2.287.",
          "Israel gained 0.99 points, yet its 8.46 percent is above Japan's 5.82. The base determines the percentage."
        ]
      },
      {
        heading: "What the share does not show",
        paragraphs: [
          "It says nothing about health, pensions or labour force participation. The old-age dependency ratio is a different measure.",
          "A share can rise because older people live longer, because births fall, or because younger people emigrate. The series separates none of these."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025, so the window is identical.",
      "The share is a population ratio, not a projection.",
      "Every country rose; the ranking is by speed, not direction.",
      "A share can rise without any increase in the number of older people if the total population shrinks.",
      "No cause is attributed to the rise.",
      "Old-age dependency and labour force participation are different measures.",
      "Population estimates can be revised."
    ],
    definitions: [
      { term: "Population aged 65 and above", meaning: "The share of the total population aged 65 or older." },
      { term: "Level and speed", meaning: "Level is the share at one date; speed is the percent change in the share over the window." },
      { term: "Old-age dependency ratio", meaning: "People aged 65 and over divided by the working-age population." }
    ],
    cannotAnswer: [
      "Whether a pension or health system can support the share.",
      "How many healthy years an older person can expect.",
      "What caused the rise in any country."
    ],
    wouldChange: [
      "Old-age dependency ratios and labour force participation.",
      "Migration data, since emigration of younger people raises the share.",
      "Projections to 2050 from a named source."
    ]
  },
  {
    slug: "life-expectancy-who-moved-fastest",
    eyebrow: "Life expectancy · 48 countries",
    title: "Life expectancy: Uganda rose 5.08 percent, Bangladesh 4.64, yet Bangladesh gained more years",
    description: "Uganda's 3.313 year gain is slightly smaller than Bangladesh's 3.324 because Bangladesh starts from a higher base. Forty-five of 48 countries improved.",
    h1: "Who improved life expectancy fastest, and does the percentage match the years gained?",
    shortAnswer: "Uganda leads the percentage ranking, 5.08 percent from 65.174 to 68.487 years, a gain of 3.313. Bangladesh is second at 4.64 percent, from 71.606 to 74.93, a gain of 3.324, slightly larger because its base is higher. Forty-five of 48 countries improved; Thailand fell 0.55 percent, Germany 0.25 and the Philippines 0.03. The median latest reading is 78.017 years.",
    tableCaption: "Life expectancy at birth in years, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change from first to latest reading, highest first.",
    sections: [
      {
        heading: "The percentage ranking rewards the lower base",
        paragraphs: [
          "Nigeria rose 4.27 percent, 2.238 years, while Tanzania rose 3.46 percent, 2.249 years. The lower percentage belongs to the larger gain, as with Uganda and Bangladesh."
        ]
      },
      {
        heading: "Three countries ended lower",
        paragraphs: [
          "Thailand went from 76.989 to 76.564, Germany from 80.993 to 80.793 and the Philippines from 69.966 to 69.946. All three moves are small.",
          "Thailand's peak, 77.606 in 2021, is above both ends. A latest reading is not necessarily the highest in the window."
        ]
      },
      {
        heading: "What a period estimate is",
        paragraphs: [
          "It summarises one year's mortality by age; it is not the lifespan of anyone alive.",
          "The windows differ: some rows start in 2017, others in 2020, and the latest years are 2023 or 2024. A few tenths of a year can sit within revisions."
        ]
      }
    ],
    caveats: [
      "Windows differ: first readings are from 2017 or 2020; latest readings are from 2023 or 2024.",
      "Values are rounded national period estimates in years.",
      "A period estimate is not a cohort lifespan.",
      "Small differences, such as a few hundredths of a year, can sit within revision noise.",
      "Forty-five of 48 countries improved.",
      "No cause is given for the changes.",
      "National averages hide differences by sex, region and income."
    ],
    definitions: [
      { term: "Life expectancy at birth", meaning: "The years a newborn would live if that year's age-specific mortality rates stayed constant." },
      { term: "Period estimate", meaning: "One year's mortality conditions, summarised; not a forecast for anyone." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent. A low base raises it." }
    ],
    cannotAnswer: [
      "Why some countries improved more than others.",
      "How life expectancy differs by sex, region or income inside a country.",
      "Whether the gains persist after the latest year."
    ],
    wouldChange: [
      "Age-specific mortality data.",
      "Cohort rather than period measures.",
      "A common window for every country."
    ]
  },
  {
    slug: "unemployment-the-latest-picture",
    eyebrow: "Unemployment · 30 countries",
    title: "Unemployment: Finland ends highest at 9.461 percent, Japan lowest at 2.451",
    description: "Twelve countries ended higher and 18 lower between 2018 and 2025. Brazil fell 51.58 percent, while Finland rose 28.53 percent.",
    h1: "Where is unemployment highest and lowest, and which way did each country move?",
    shortAnswer: "In 2025 the rate runs from 2.451 percent in Japan to 9.461 in Finland, with a median of 4.746 across 30 countries. Eighteen ended below their 2018 reading and 12 above. Brazil fell most in relative terms, 51.58 percent, from 12.329 to 5.97, while Finland rose 28.53 percent, from 7.361 to 9.461. Every row covers the same window, 2018 to 2025.",
    tableCaption: "Unemployment rate in percent, latest reading, highest first. All rows compare 2018 with 2025.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "The latest spread",
        paragraphs: [
          "Finland leads at 9.461 percent, ahead of Morocco at 9 and Chile at 8.974. Japan is lowest at 2.451, then Mexico at 2.673 and Korea at 2.683. The median is 4.746."
        ]
      },
      {
        heading: "Most countries fell from 2018",
        paragraphs: [
          "Eighteen of 30 ended lower. Brazil lost 6.359 points, Italy 4.147 and India 3.433, while Finland gained 2.1, Chile 1.351 and Kenya 1.165.",
          "The 2020 peak is visible in many rows: Colombia reached 15.983 and sits at 8.29 in 2025."
        ]
      },
      {
        heading: "What the rate leaves out",
        paragraphs: [
          "People who are not looking for work are not counted as unemployed. A low rate can coexist with low participation or with many informal jobs.",
          "The rate also says nothing about hours, wages or job quality."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025, so the window is identical.",
      "Definitions and survey methods differ by country; some series are modelled estimates.",
      "The rate counts people available for and seeking work, not everyone without a job.",
      "Eighteen countries fell and 12 rose; the direction is mixed.",
      "No cause is attributed to any change.",
      "National averages hide differences by age, sex and region.",
      "The 30 countries are a sample of labour markets."
    ],
    definitions: [
      { term: "Unemployment rate", meaning: "The share of people in the labour force who have no work and are available for and looking for it." },
      { term: "Labour force", meaning: "People with work plus people without work who are available and looking." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "Whether the people who found work found good work.",
      "How participation and hours changed alongside the rate.",
      "What caused a country's rate to rise or fall."
    ],
    wouldChange: [
      "Participation and employment-to-population data.",
      "Hours worked and wage data.",
      "A harmonised unemployment series."
    ]
  },
  {
    slug: "dpt-coverage-the-latest-picture",
    eyebrow: "DPT immunization · 46 countries",
    title: "DPT coverage: Nigeria rises 21.82 percent and still ends lowest at 67",
    description: "The median latest reading is 94 percent and the maximum 99. Twenty-eight of 46 countries ended below their first reading.",
    h1: "How high is DPT coverage now, and where did it fall?",
    shortAnswer: "In 2024 DPT coverage runs from 67 percent in Nigeria to 99 in Japan and Turkiye, with a median of 94 across 46 countries. Twenty-eight ended below their 2017 reading, 13 rose and five were flat. The Philippines fell 15.48 percent, from 84 to 71, and Argentina 14.77, from 88 to 75. Nigeria gained 12 points, from 55 to 67, the largest rise, and still sits last.",
    tableCaption: "DPT immunization coverage in percent, latest reading, highest first. All rows compare 2017 with 2024.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "A high median with a long tail",
        paragraphs: [
          "Japan and Turkiye end at 99, Israel at 98, and Belgium and Bangladesh at 97. The median is 94.",
          "Below it, Nigeria is at 67, the Philippines at 71, South Africa at 74 and Argentina at 75. The lowest rows are far from the median."
        ]
      },
      {
        heading: "More countries slipped than rose",
        paragraphs: [
          "Twenty-eight fell, 13 rose and five were flat. The largest falls in points are Argentina (88 to 75), the Philippines (84 to 71) and South Africa (84 to 74).",
          "The largest gains are Nigeria (55 to 67), Kenya (81 to 91) and Brazil (83 to 91)."
        ]
      },
      {
        heading: "What a coverage rate records",
        paragraphs: [
          "It is an estimate of doses delivered relative to the target population, not a measure of immunity or access.",
          "A national average hides differences between regions, and stockouts or supply problems are not recorded here."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024, so the window is identical.",
      "Values are rounded whole percents; the maximum here is 99.",
      "Coverage is an estimate that can combine administrative and survey data.",
      "Twenty-eight fell, 13 rose and five were flat.",
      "A national average hides subnational differences.",
      "Stockouts, access and demand are not recorded.",
      "The 46 countries are a sample of national programmes."
    ],
    definitions: [
      { term: "DPT immunization coverage", meaning: "The estimated share of the target population receiving the DPT doses counted." },
      { term: "Modelled estimate", meaning: "A figure combining reported administrative data with survey and other inputs, not a raw count." },
      { term: "Median", meaning: "The middle value of the 46 latest readings." }
    ],
    cannotAnswer: [
      "Why coverage changed in a country.",
      "Whether children who missed DPT missed other vaccines too.",
      "How subnational coverage differs."
    ],
    wouldChange: [
      "Administrative and survey data compared side by side.",
      "Stock and supply logs.",
      "Subnational series."
    ]
  },
  {
    slug: "household-consumption-per-capita-the-latest-picture",
    eyebrow: "Household consumption per capita · 26 countries",
    title: "Household consumption per capita: Switzerland ends at 46,013 USD, Bangladesh at 1,391.775",
    description:
      "Twenty-three of 26 countries ended above their first reading. The median is 19,965.427 USD, and only the United Kingdom, Finland and Austria ended lower.",
    h1: "Where does household consumption per person stand, and which countries slipped?",
    shortAnswer:
      "In the latest reading, household consumption per person runs from 1,391.775 USD in Bangladesh to 46,013.003 in Switzerland, with a median of 19,965.427 across 26 countries. Twenty-three ended above their first reading. The three that ended lower are the United Kingdom, from 30,474.371 to 29,689.124, Finland, from 23,706.917 to 23,216.229, and Austria, from 23,450.163 to 23,439.9. China had the largest relative rise, 45.94 percent, from 3,675.78 to 5,364.457.",
    tableCaption:
      "Household consumption per person in USD, latest reading, highest first. Each row shows its own latest year.",
    sortLabel: "Sorted by latest reading, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The spread is wide, and the top is not the fastest riser",
        paragraphs: [
          "Switzerland ends at 46,013.003 USD, followed by Australia at 33,633.916 and the United Kingdom at 29,689.124. Bangladesh is lowest at 1,391.775, then Kenya at 1,412.627 and India at 1,502.64. The median is 19,965.427, Italy's reading.",
          "A high level does not imply a fast rise. Switzerland gained 3.25 percent, while China gained 45.94 percent from a much lower base and Ireland 10.09 percent. Ireland added 2,244.433 USD, the largest absolute gain in the set, and still ends sixth."
        ]
      },
      {
        heading: "Most rows bottomed in 2020 and recovered",
        paragraphs: [
          "For most countries the lowest reading in the window falls in 2020: Canada reached 24,482.677, the United Kingdom 26,658.008 and France 19,474.41. By 2025 all three are higher than that trough, though the United Kingdom is still below its 2019 peak of 30,661.206.",
          "Not every series recovered. Denmark peaked at 28,484.311 in 2021 and ends at 27,336.259, and Finland peaked at 23,778.466 in 2019 and ends at 23,216.229."
        ]
      },
      {
        heading: "What a per-person dollar figure leaves out",
        paragraphs: [
          "The series is household consumption divided by population, in constant 2015 US dollars, so it removes price inflation over time, though it is still a dollar conversion rather than a purchasing-power comparison. It says nothing about how spending is distributed within a country.",
          "It also covers spending, not income or wealth, and a high average can coexist with many households far below it. Japan and Ghana end in 2024 while the other rows end in 2025, so the comparison mixes two years."
        ]
      }
    ],
    caveats: [
      "Japan and Ghana run from 2017 to 2024; every other row runs from 2018 to 2025.",
      "Values are per person in constant 2015 US dollars, not adjusted for price differences between countries.",
      "Three countries end lower: the United Kingdom, Finland and Austria.",
      "A per-person average hides how spending is distributed across households.",
      "The series covers household and nonprofit spending, not government spending or investment.",
      "Relative change near a high base is small: Switzerland's 3.25 percent is 1,447.978 USD.",
      "The 26 countries are a sample, not every country."
    ],
    definitions: [
      { term: "Household consumption per capita", meaning: "Household and nonprofit spending on goods and services divided by population, in constant US dollars." },
      { term: "Constant US dollars", meaning: "Values held at a fixed 2015 price level, so inflation over time is removed but exchange rates are not." },
      { term: "Latest reading", meaning: "The most recent observation in each country's note; it is 2024 for Japan and Ghana and 2025 for the rest." }
    ],
    cannotAnswer: [
      "Whether a typical household is better off, since an average says nothing about distribution.",
      "What caused a country's consumption to rise or fall.",
      "How much of the spending went to goods rather than services."
    ],
    wouldChange: [
      "Consumption per person adjusted for purchasing power.",
      "Distributional data such as median household spending.",
      "A split between goods, services and durables."
    ],
  },
  {
    slug: "inflation-the-latest-picture",
    eyebrow: "Consumer price inflation · 26 countries",
    title: "Inflation: Ghana ends at 14.205 percent, Sri Lanka at -4.764",
    description:
      "The median latest rate is 2.673 percent. Seventeen countries end above their 2018 rate and nine below, after the shared spike in between.",
    h1: "Where does inflation stand now, and which countries ended below where they started?",
    shortAnswer:
      "In 2025 the annual rate runs from -4.764 percent in Sri Lanka to 14.205 in Ghana, with a median of 2.673 across 26 countries. Seventeen ended above their 2018 reading and nine below. Sri Lanka peaked at 49.721 in 2022 and now has the only negative reading, while Ghana peaked at 38.107 in 2023 and still ends highest. Ireland shows why relative change misleads near zero: it went from 0.471 to 2.21, a 369.2 percent rise.",
    tableCaption:
      "Annual consumer price inflation in percent, latest reading, highest first. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by the latest annual rate, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The latest spread is far narrower than the peak",
        paragraphs: [
          "Ghana ends at 14.205 percent and Egypt at 14.073, well above the median of 2.673. At the other end, Sri Lanka is at -4.764, China at 0.06 and Switzerland at 0.154. Ghana, Egypt, Bangladesh, Colombia and Brazil are the only countries above 5 percent.",
          "The gap is modest next to the spike: Sri Lanka alone peaked at 49.721 in 2022, and Ghana at 38.107 in 2023."
        ]
      },
      {
        heading: "No country ends at its highest rate",
        paragraphs: [
          "Every one of the 26 rows peaked before its latest reading. Canada peaked at 6.803 in 2022 and ends at 2.072, a fall of 4.731. Sri Lanka is 54.485 points below its peak and Ghana 23.902.",
          "A lower rate is not a lower price level. Where the rate stays positive, prices are still rising; only Sri Lanka's latest reading is negative."
        ]
      },
      {
        heading: "Relative change near zero is unstable",
        paragraphs: [
          "Ireland rose from 0.471 to 2.21, a 369.2 percent increase because the base is small. Israel rose 277.77 percent from 0.805 to 3.041, and Japan 220.75 percent from 0.989 to 3.172.",
          "At the other end, Sri Lanka's -323.13 percent is a move from 2.135 to -4.764, and China's -97.13 percent is from 2.075 to 0.06. The percentage ranks the base as much as the change."
        ]
      }
    ],
    caveats: [
      "All 26 rows run from 2018 to 2025.",
      "The figures are annual rates of change in consumer prices, not price levels.",
      "A negative rate means prices fell in that year, not that they returned to an earlier level.",
      "Relative change is unstable when the first rate is near zero: Ireland's 0.471 base becomes 369.2 percent.",
      "Consumer baskets differ between countries, so equal rates do not mean equal price pressure.",
      "The series gives no cause for the spike or its unwinding.",
      "The 26 countries are a sample, not every economy."
    ],
    definitions: [
      { term: "Consumer price inflation", meaning: "The annual percentage change in a country's consumer price index." },
      { term: "Peak", meaning: "The highest annual rate in the window, not the highest price level." },
      { term: "Disinflation", meaning: "A falling inflation rate. Prices can still be rising, only more slowly." }
    ],
    cannotAnswer: [
      "Whether purchasing power recovered, since a falling rate does not mean falling prices.",
      "Why the peak clustered around 2022 in most rows.",
      "How different households experienced the same average rate."
    ],
    wouldChange: [
      "Core inflation, which strips food and energy.",
      "Wage data read alongside prices.",
      "A revision of the underlying CPI series."
    ],
  },
  {
    slug: "gdp-per-capita-the-latest-picture",
    eyebrow: "GDP per capita · 47 countries",
    title: "GDP per capita: Ireland ends at 131,592 USD, Uganda at 1,206",
    description:
      "Forty-four of 47 countries ended above their first reading. Nigeria fell 40.51 percent and Japan 11.55, while Turkiye rose 92.06 percent.",
    h1: "How wide is the gap in GDP per person, and which countries ended lower?",
    shortAnswer:
      "In the latest reading, GDP per capita runs from 1,206.304 USD in Uganda to 131,592.462 in Ireland, with a median of 18,599.442 across 47 countries. Forty-four rose and three fell. The falls are Nigeria, from 2,057.879 to 1,224.254, Japan, from 40,645.478 to 35,951.045, and South Africa, from 6,914.178 to 6,597.715. Turkiye rose 92.06 percent, Poland 81.5 and Ireland 62.85, the largest relative gains.",
    tableCaption:
      "GDP per capita in current US dollars, latest reading, highest first. All rows compare 2018 with 2025.",
    sortLabel: "Ordered by the latest GDP per capita, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The top is far above the middle",
        paragraphs: [
          "Ireland ends at 131,592.462 USD, Switzerland at 114,769.012 and Singapore at 98,813.979. The median is 18,599.442, Turkiye's reading, and Uganda's 1,206.304 is the lowest, followed by Nigeria at 1,224.254 and Tanzania at 1,318.819.",
          "A high level is not a high growth rate. Norway ends fourth at 94,594.193 but is 18,527.938 below its 2022 peak of 113,122.131, and Egypt is 1,147.501 below its 2022 peak of 4,233.308 despite ending at 3,085.807."
        ]
      },
      {
        heading: "Three countries ended lower",
        paragraphs: [
          "Nigeria's fall is the largest, 40.51 percent, from 2,057.879 to 1,224.254; its peak was 3,189.813 in 2019, so the latest is 1,965.559 below it. Japan fell 11.55 percent to 35,951.045, and South Africa 4.58 percent to 6,597.715, where the first year is also the peak.",
          "Korea is not among them, but it barely rose, 2.44 percent, and sits 1,291.497 below its 2021 peak. Pakistan rose 1.69 percent, the smallest gain."
        ]
      },
      {
        heading: "What a dollar average does not rank",
        paragraphs: [
          "GDP per capita is output per resident in current US dollars. It is not adjusted for purchasing power or inflation, so a country with high inflation or a weaker currency can post a large dollar gain that says little about the volume of output.",
          "It also says nothing about distribution, unpaid work or the different prices people face. Ireland's 131,592.462 is an average, not a typical income."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Dollar values mix output with prices and exchange rates, and the series separates neither.",
      "The population denominator is an estimate that can be revised.",
      "Three countries end lower: Nigeria, Japan and South Africa.",
      "Relative change is unstable at small bases; Uganda's 52.28 percent starts from 792.166.",
      "GDP per capita is an average and says nothing about distribution.",
      "The 47 countries are a sample, not the full world."
    ],
    definitions: [
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, here in current US dollars." },
      { term: "Current US dollars", meaning: "Money values at market exchange rates, with no adjustment for price inflation." },
      { term: "Peak", meaning: "The highest reading in each country's window; Norway's is 2022, not 2025." }
    ],
    cannotAnswer: [
      "Whether a typical resident is better off, since an average hides distribution and prices.",
      "What caused a country's rise or fall.",
      "How the ranking would change under purchasing power parity."
    ],
    wouldChange: [
      "A PPP-adjusted series.",
      "GDP in constant prices.",
      "Distributional data such as median income."
    ],
  },
  {
    slug: "exports-who-moved-fastest",
    eyebrow: "Exports · 40 countries",
    title: "Exports: Uganda rises 166 percent, Ireland adds the most dollars",
    description:
      "All 40 countries ended above their first reading. The top three by percentage are all far below France's 1.124, the largest latest total.",
    h1: "Who moved fastest in exports, and does the percentage match the dollars added?",
    shortAnswer:
      "Uganda leads the percentage ranking, 166 percent, from 0.005 to 0.013 trillion USD, followed by Tanzania at 103.57 and Ireland at 102.75. Ireland added the most dollars, 0.5123 trillion, while France added 0.2085 and ends highest at 1.124. Ranked by dollars added the order is Ireland, Singapore and Switzerland, so the two rankings disagree.",
    tableCaption:
      "Exports of goods and services in trillions of current US dollars, sorted by relative change, highest first.",
    sortLabel: "Ranked by relative change from first to latest reading, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "Small bases top the percentage table",
        paragraphs: [
          "Uganda's 166 percent is 0.0083 trillion USD, from 0.005 to 0.013. Tanzania's 103.57 percent is 0.0087, from 0.0084 to 0.017. Ireland's 102.75 percent is 0.5123, from 0.499 to 1.011. The three percentages are close; the dollar amounts are not.",
          "The level table looks different: France ends at 1.124, the Netherlands at 1.075, Singapore at 1.074 and Ireland at 1.011. The median is 0.33."
        ]
      },
      {
        heading: "Every series rises, but some peak before the end",
        paragraphs: [
          "All 40 end above their first reading, yet not every row rises every year. Norway peaked at 0.331 in 2022 and ends at 0.241, and Canada peaked at 0.742 in 2022 and ends at 0.727. Saudi Arabia peaked at 0.446 in 2022 and ends at 0.38.",
          "Sri Lanka has the smallest rise, 1.48 percent, from 0.0203 to 0.021, and it ends at its highest reading. A positive change can be very small."
        ]
      },
      {
        heading: "What a dollar export total does not show",
        paragraphs: [
          "The values are current US dollars, so volumes, prices and exchange rates are all inside the number. A country can ship more goods and record fewer dollars if prices fall or its currency weakens.",
          "Nor does it show the product mix, who keeps the proceeds, or how much of each shipment is imported parts."
        ]
      }
    ],
    caveats: [
      "Ghana covers 2017 to 2024; every other row covers 2018 to 2025.",
      "Values are trillions of current US dollars, not adjusted for inflation or purchasing power.",
      "Dollar totals mix volume with prices and exchange rates.",
      "Relative change is unstable at small bases: Uganda's 166 percent is 0.0083 trillion USD.",
      "All 40 rows rose, but several sit below an earlier peak.",
      "The series gives no reason for any country's rise.",
      "The 40 countries are a sample of world trade."
    ],
    definitions: [
      { term: "Exports of goods and services", meaning: "Goods and services sold abroad, valued in current US dollars." },
      { term: "Relative change", meaning: "The change divided by the first reading. A small base produces a large percentage." },
      { term: "Median", meaning: "The middle of the 40 latest readings when they are ordered." }
    ],
    cannotAnswer: [
      "How much of the change is volume rather than price or exchange rate.",
      "What caused a country's exports to rise.",
      "How exports are split across industries, firms or destinations."
    ],
    wouldChange: [
      "A volume or constant-price series.",
      "Exports broken down by product and trading partner.",
      "Exports as a share of GDP, to compare countries of very different size."
    ],
  },
  {
    slug: "imports-who-moved-fastest",
    eyebrow: "Imports · 47 countries",
    title: "Imports: Uganda rises 150.7 percent, the United States adds the most dollars",
    description:
      "Forty-six of 47 countries ended above their first reading. Sri Lanka fell 7.09 percent, and India's row covers only 2022 to 2025.",
    h1: "Which import bills grew fastest, and which country fell?",
    shortAnswer:
      "Uganda leads the percentage ranking, 150.7 percent, from 0.0071 to 0.018 trillion USD, followed by Viet Nam at 90.51 and Ireland at 88.77. The United States added the most dollars, 1.182, from 2.932 to 4.114, and ends highest. Sri Lanka is the only fall, 7.09 percent, from 0.0268 to 0.025. India's 9.61 percent covers 2022 to 2025, a shorter window than the rest.",
    tableCaption:
      "Imports of goods and services in trillions of current US dollars, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Ordered by relative change, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The largest bills are not the fastest movers",
        paragraphs: [
          "The United States ends at 4.114 trillion USD, China at 3.292 and Germany at 1.923. Their percentage changes, 40.33, 28.4 and 29.48, sit in the middle of the table, below Uganda's 150.7 and Viet Nam's 90.51.",
          "At the bottom of the level table, Tanzania and Uganda both end at 0.018, and Sri Lanka at 0.025. Size and openness both shape an import bill, and this series separates neither."
        ]
      },
      {
        heading: "The one decline and the shortest window",
        paragraphs: [
          "Sri Lanka falls from 0.0268 to 0.025, with its peak in 2018, the first year. India starts in 2022 at 0.866 and ends at 0.95 in 2025, so its 9.61 percent rests on a much shorter window than the rest.",
          "Pakistan is next, 3.39 percent, from 0.0678 to 0.07, and it ends 0.014 below its 2022 peak of 0.084."
        ]
      },
      {
        heading: "What the total leaves out",
        paragraphs: [
          "Imports include intermediate, capital and consumer goods, and some value is re-exported. A larger bill is not by itself a worse outcome.",
          "The figures are in current dollars, so prices and exchange rates are inside the change. The series does not say whether more goods arrived or the same goods cost more."
        ]
      }
    ],
    caveats: [
      "India starts in 2022; Ghana, Japan and the United States run from 2017 to 2024; the rest run from 2018 to 2025.",
      "Values are trillions of current US dollars, so inflation and cross-country price differences are not removed.",
      "A dollar total mixes volume with prices and exchange rates.",
      "India's window is shorter than every other row's, so its percentage is not comparable in duration.",
      "Forty-six of 47 rose; Sri Lanka is the only fall.",
      "The series gives no cause for any change.",
      "The 47 countries are a sample of world trade."
    ],
    definitions: [
      { term: "Imports of goods and services", meaning: "Goods and services bought abroad, valued in current US dollars." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent. A short window can produce a smaller percentage." },
      { term: "Median", meaning: "The middle value of the 47 latest readings." }
    ],
    cannotAnswer: [
      "How much of a bigger bill is more goods, higher prices or a weaker currency.",
      "What caused a country's imports to change.",
      "How imports affect domestic producers or consumers."
    ],
    wouldChange: [
      "Constant-price or volume data.",
      "An import breakdown by product and use.",
      "Imports as a share of GDP."
    ],
  },
  {
    slug: "household-consumption-who-moved-fastest",
    eyebrow: "Household consumption · 47 countries",
    title: "Household consumption: Turkiye rises 107.11 percent, Japan falls 17.71",
    description:
      "Forty-five of 47 countries ended above their first reading. The United States added 6.605 trillion USD, the most, while Korea ended 0.0022 lower.",
    h1: "Who moved fastest in household consumption, and how large are the dollar moves?",
    shortAnswer:
      "Turkiye leads the percentage ranking, 107.11 percent, from 0.422 to 0.874 trillion USD, followed by Poland at 70.81 and Uganda at 69.75. The United States added the most dollars, 6.605, from 13.291 to 19.896, and China added 2.602. Only Japan and Korea ended lower: Japan fell 17.71 percent, from 2.702 to 2.224, and Korea 0.24 percent, from 0.901 to 0.899.",
    tableCaption:
      "Household consumption expenditure in trillions of current US dollars, sorted by relative change, highest first.",
    sortLabel: "Ranked by relative change over each country's window.",
    showPeak: true,
    sections: [
      {
        heading: "Percentages and dollars rank differently",
        paragraphs: [
          "Turkiye's 107.11 percent is 0.4519 trillion USD. Poland's 70.81 is 0.2487, and Uganda's 69.75 is 0.0166. Ranked by dollars added, the leaders are the United States at 6.605, China at 2.602 and Turkiye at 0.4519.",
          "The level table is headed by the United States at 19.896, China at 7.486 and Germany at 2.687. The median is 0.341, and Uganda's 0.04 is the smallest."
        ]
      },
      {
        heading: "Two declines, one of them deep",
        paragraphs: [
          "Japan falls from 2.702 to 2.224, a loss of 0.479, and ends at its lowest reading. Its peak was 2.807 in 2019. Korea moves from 0.901 to 0.899, a fall of 0.0022, with a peak of 0.921 in 2023.",
          "Other rows also sit below an earlier peak: Egypt peaked at 0.38 in 2022 and ends at 0.341, and Mexico peaked at 1.294 in 2024 and ends at 1.287."
        ]
      },
      {
        heading: "What the aggregate measures",
        paragraphs: [
          "It covers household and nonprofit spending on goods and services, not government spending or investment. It is a national total in current dollars, so it says nothing about spending per person.",
          "Four rows start in 2017 and end in 2024, including the United States, China, Japan and Ghana; the rest run from 2018 to 2025. The comparison mixes those windows."
        ]
      }
    ],
    caveats: [
      "Four rows start in 2017 and end in 2024; the rest cover 2018 to 2025.",
      "Values are national totals in current US dollars, not spending per person.",
      "The total includes nonprofits serving households, not only families.",
      "Percentages and dollar changes rank countries differently: Turkiye's 107.11 percent is 0.4519 trillion USD.",
      "Japan and Korea are the only declines.",
      "The series gives no cause for any change.",
      "The 47 countries are a sample, not every economy."
    ],
    definitions: [
      { term: "Household consumption expenditure", meaning: "Final consumption spending by households and nonprofits, valued in current US dollars." },
      { term: "Relative change", meaning: "The change divided by the first reading. A low base raises the percentage." },
      { term: "Median", meaning: "The middle value of the 47 latest readings." }
    ],
    cannotAnswer: [
      "Whether a typical household is better off, since the total is not per person.",
      "What caused a country's consumption to rise or fall.",
      "How spending is distributed across income groups."
    ],
    wouldChange: [
      "Consumption per person, adjusted for prices.",
      "A breakdown by goods, services and durables.",
      "Distributional data such as median household income."
    ],
  },
  {
    slug: "population-who-moved-fastest",
    eyebrow: "Population · 47 countries",
    title: "Population: Uganda grows 23.62 percent, Poland shrinks 4.05",
    description:
      "Forty-four of 47 countries grew. India added 89.206 million people, the most, while Japan, Poland and Italy declined.",
    h1: "Which populations grew fastest, and where did they shrink?",
    shortAnswer:
      "Uganda grew fastest in relative terms, 23.62 percent, from 41.566 to 51.385 million, followed by Tanzania at 22.82 and Saudi Arabia at 22.44. India added the most people, 89.206 million, from 1,374.659 to 1,463.866, and remains largest. Three countries shrank: Poland fell 4.05 percent, Japan 2.72 and Italy 1.61.",
    tableCaption:
      "Population in millions, sorted by relative change, highest first. All rows compare 2018 with 2025.",
    sortLabel: "Ordered by relative change in population, highest first.",
    showPeak: true,
    sections: [
      {
        heading: "The fastest growers are not the biggest",
        paragraphs: [
          "Uganda's 23.62 percent is 9.819 million people, while India's 6.49 percent is 89.206 million. Tanzania added 13.109 million and Nigeria 32.589. Ranked by people added, India, Nigeria and Pakistan lead; ranked by percentage, Uganda, Tanzania and Saudi Arabia do.",
          "The largest populations are India at 1,463.866, China at 1,406.585 and the United States at 341.785. Ireland is smallest at 5.484, just below Norway at 5.611."
        ]
      },
      {
        heading: "Three declines and some turns",
        paragraphs: [
          "Poland falls from 37.975 to 36.436, Japan from 126.811 to 123.367 and Italy from 59.877 to 58.916. For all three the first year is also the peak.",
          "China is still above its first reading, but its 2021 peak of 1,412.36 is 5.775 million above the 2025 level. Korea is 0.152 below its 2020 peak and Thailand 0.115 below its 2022 peak."
        ]
      },
      {
        heading: "What a population total is",
        paragraphs: [
          "It is a mid-year estimate of everyone counted as resident, not a count of citizens. It hides age structure, and a stable total can cover a shrinking working-age group and a growing older one.",
          "The series does not split births, deaths and migration, so it cannot explain a country's growth."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Values are estimates in millions, rounded.",
      "Population estimates are revised after censuses and register updates.",
      "Births, deaths and migration are not shown, and no cause is given for any change.",
      "Three countries fell and 44 rose in this set.",
      "A national total hides age structure and regional differences.",
      "The 47 countries are a sample of the world population."
    ],
    definitions: [
      { term: "Population", meaning: "Total resident population at mid-year, in millions, as reported by the source." },
      { term: "Relative change", meaning: "The change divided by the first reading, expressed as a percentage." },
      { term: "Peak", meaning: "The highest reading in each country's window. China's is 2021, not 2025." }
    ],
    cannotAnswer: [
      "How old or young a population is.",
      "Whether a rise came from births, longer lives or migration.",
      "What a population will be after 2025."
    ],
    wouldChange: [
      "Age pyramids and dependency ratios.",
      "Birth, death and migration components.",
      "A longer window that shows whether a turn persists."
    ],
  },
  {
    slug: "urban-share-who-moved-fastest",
    eyebrow: "Urban population share · 25 countries",
    title: "Urban share: Bangladesh rises 8.92 percent, Switzerland adds the most points",
    description:
      "Twenty-four of 25 countries became more urban. Israel is the only decline, 0.067 points.",
    h1: "Who became more urban fastest, and does the percentage match the points gained?",
    shortAnswer:
      "Bangladesh leads the percentage ranking, 8.92 percent, from 30.518 to 33.24 percent of its population, but Switzerland added the most points, 6.435, from 79.292 to 85.727. China added 4.843 points and Indonesia 4.297. Israel is the only decline, from 91.646 to 91.578, a fall of 0.067 points.",
    tableCaption:
      "Urban population share in percent, sorted by relative change, highest first. All rows compare 2018 with 2025.",
    sortLabel: "Ordered by relative change in the urban share.",
    sections: [
      {
        heading: "Level and speed point at different countries",
        paragraphs: [
          "Argentina has the highest latest share, 92.352 percent, but rose only 0.5839 points, 0.64 percent. Japan is second at 92.3 and rose 0.6624 points. Bangladesh, lowest at 33.24, rose 2.722 points for the fastest percentage.",
          "Switzerland's 6.435 points are the largest absolute gain, followed by China at 4.843 and Indonesia at 4.297. None of the three has the highest share."
        ]
      },
      {
        heading: "One decline, and it is tiny",
        paragraphs: [
          "Israel goes from 91.646 to 91.578, a fall of 0.067 points. Its lowest reading is 91.498 in 2022, so the series wobbles rather than falling steadily.",
          "A move that small is within the range of revisions and of differing urban definitions. It is not evidence of a broad reversal."
        ]
      },
      {
        heading: "What the share means",
        paragraphs: [
          "Urban is a national classification, not a fixed physical measure. A settlement counted as urban in one country may be rural in another, so levels are not strictly comparable across borders.",
          "The share also says nothing about services, housing or congestion inside cities. It counts where people live, not how they live."
        ]
      }
    ],
    caveats: [
      "The window is 2018 to 2025 for every row.",
      "Shares are national estimates, rounded.",
      "Each country classifies urban by its own criteria, so levels are not strictly comparable.",
      "Twenty-four countries rose and Israel fell 0.067 points.",
      "The share can rise through city growth or through rural decline, and the series does not separate the two.",
      "The source gives no cause for the shifts.",
      "National averages hide the size and distribution of cities."
    ],
    definitions: [
      { term: "Urban population share", meaning: "The share of total population living in areas the national authority classifies as urban." },
      { term: "Percentage points", meaning: "The simple difference between two shares. Switzerland's 6.435 point gain equals an 8.12 percent relative rise." },
      { term: "Peak", meaning: "The highest reading in each country's window; Israel's is 2018." }
    ],
    cannotAnswer: [
      "Whether city residents have better services or housing.",
      "Whether a policy or migration produced a country's change.",
      "How large or dense its cities are."
    ],
    wouldChange: [
      "A harmonized definition of urban across countries.",
      "City-level population data rather than one national share.",
      "Migration and natural increase separated."
    ],
  },
  {
    slug: "business-density-who-moved-fastest",
    eyebrow: "New business density · 25 countries",
    title: "New business density: Egypt rises 317.01 percent, Denmark falls 30.57",
    description:
      "Eighteen of 25 countries registered more new firms per person at the end. The United Kingdom still has the highest level, 19.191 per 1,000 people.",
    h1: "Where did new business registrations rise fastest, and where did they fall?",
    shortAnswer:
      "Egypt leads the percentage ranking, 317.01 percent, from 0.0635 to 0.265 registrations per 1,000 people, followed by Indonesia at 190.61 and Brazil at 139.79. The United Kingdom has the highest latest level, 19.191, and added the most in absolute terms, 4.187. Denmark fell furthest, 30.57 percent, from 9.864 to 6.849, and Switzerland fell 28.16 percent.",
    tableCaption:
      "New business registrations per 1,000 people, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Ranked by relative change in registrations per 1,000 people.",
    showPeak: true,
    sections: [
      {
        heading: "Big percentages come from small bases",
        paragraphs: [
          "Egypt's 317.01 percent is an increase of 0.2013 registrations per 1,000 people. Indonesia's 190.61 percent is 0.6189, and Brazil's 139.79 percent is 3.886. The percentage ranking and the absolute ranking disagree.",
          "Ranked by registrations added, the United Kingdom leads with 4.187, then Brazil with 3.886 and Chile with 3.031. The United Kingdom's 27.9 percent sits well below Egypt's."
        ]
      },
      {
        heading: "Seven countries ended lower",
        paragraphs: [
          "Denmark falls from 9.864 to 6.849, Switzerland from 4.353 to 3.127, Ghana from 1.564 to 1.37 and Bangladesh from 0.0738 to 0.065. Austria, Ireland and Israel also end below their first reading.",
          "China is not among them, but it peaked at 20.068 in 2023 and ends at 15.591, 4.478 below. The United Kingdom peaked at 20.152 in 2023 and ends at 19.191."
        ]
      },
      {
        heading: "What a registration count records",
        paragraphs: [
          "It counts formal company registrations, not every enterprise. Informal and unregistered businesses are outside it, so a low count may mean many unregistered firms rather than few firms.",
          "The count also depends on what the register covers and on the population in the denominator. Neither is shown here, and the windows differ: first years run from 2015 to 2017, latest years from 2022 to 2024."
        ]
      }
    ],
    caveats: [
      "Windows differ: first years run from 2015 to 2017, latest years from 2022 to 2024.",
      "Values are registrations per 1,000 people, rounded.",
      "Registers cover formal companies only; informal businesses are not counted.",
      "Registration rules and register coverage differ by country.",
      "The count does not record whether a business survives.",
      "The series gives no reason for the moves.",
      "The 25 countries are a sample of registries."
    ],
    definitions: [
      { term: "New business density", meaning: "Registrations of new companies in a year, scaled per 1,000 people, as reported by the source." },
      { term: "Formal registration", meaning: "An entry in the company register, not every business that exists." },
      { term: "Relative change", meaning: "The change divided by the first reading, so a tiny base can dominate the percentage." }
    ],
    cannotAnswer: [
      "Whether a registration became an employer or closed within a year.",
      "How many businesses exist outside the register.",
      "What policy or economic condition drove a country's count."
    ],
    wouldChange: [
      "Survival and employment data for registered firms.",
      "Estimates of the informal sector.",
      "A common register definition across countries."
    ],
  },
  {
    slug: "hospital-beds-who-moved-fastest",
    eyebrow: "Hospital beds · 26 countries",
    title: "Hospital beds: Indonesia rises 41.24 percent, Ghana falls 55.97",
    description:
      "Sixteen of 26 countries ended below their first reading. Korea still has the most beds per person, 12.81, while Ghana's latest reading is from 2015.",
    h1: "Where did hospital beds rise or fall fastest, and how comparable are the years?",
    shortAnswer:
      "Indonesia leads the percentage ranking, 41.24 percent, from 0.97 to 1.37 beds per 1,000 people, followed by China at 39.01 and Bangladesh at 16.46. Ghana falls furthest, 55.97 percent, from 1.567 in 1985 to 0.69 in 2015. Sixteen of 26 ended lower. Korea has the highest latest count, 12.81 in 2022, and Japan is second at 12.59.",
    tableCaption:
      "Hospital beds per 1,000 people, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Ordered by relative change in beds per 1,000 people.",
    showPeak: true,
    sections: [
      {
        heading: "Gains at the top, losses below",
        paragraphs: [
          "Indonesia's 41.24 percent is 0.4 beds, from 0.97 to 1.37, and China's 39.01 percent is 1.58, from 4.05 to 5.63. China's gain is the largest in absolute terms in the set.",
          "At the other end, Ghana's 55.97 percent is a fall of 0.877, Finland's 39.02 is 1.67 and Argentina's 32.12 is 1.59. Ranked by beds lost, Finland and Argentina are larger than Ghana's percentage suggests."
        ]
      },
      {
        heading: "The latest column mixes years",
        paragraphs: [
          "Korea's 12.81 is from 2022 and Japan's 12.59 from 2022, while Ghana's 0.69 is from 2015 and Egypt's 1.06 from 2021. A ranking by level is partly a ranking by date.",
          "First years span 1985 to 2016: Ghana starts in 1985, Australia in 2009 and Colombia in 2013. Ghana's percentage covers three decades, not a few years."
        ]
      },
      {
        heading: "What a bed count measures",
        paragraphs: [
          "The count is a stock of inpatient beds per 1,000 residents. It says nothing about occupancy, equipment or how many staff work each bed, so a bed in a well-staffed ward and one in an empty one count alike.",
          "Countries also differ in what they count as a hospital bed, which weakens comparisons between them."
        ]
      }
    ],
    caveats: [
      "Latest years span 2015 to 2023; Ghana's is 2015 and Germany's 2023.",
      "First years span 1985 to 2016, so Ghana's percentage covers three decades.",
      "The figure is a stock of beds at one date, not admissions or use.",
      "Sixteen of 26 countries end below their first reading.",
      "Beds are not staff, equipment or quality of care.",
      "The series gives no cause for any change.",
      "One national average hides differences between regions and facilities."
    ],
    definitions: [
      { term: "Hospital beds", meaning: "The number of inpatient beds per 1,000 residents reported for a country and year." },
      { term: "Stock measure", meaning: "A level at a point in time, such as beds available, not a flow such as admissions." },
      { term: "Relative change", meaning: "The bed change divided by the first reading, in percent. A low starting count inflates it." }
    ],
    cannotAnswer: [
      "Whether the beds are staffed, equipped or occupied.",
      "Why a country's count rose or fell.",
      "How many people can actually reach a bed."
    ],
    wouldChange: [
      "Bed occupancy and nurse staffing numbers.",
      "Admissions and average length of stay.",
      "The same reference year for every country."
    ],
  },
  {
    slug: "extreme-poverty-where-it-stalled",
    eyebrow: "Extreme poverty · 34 countries",
    title: "Extreme poverty: India is 49.2 points below its 1987 peak, Nigeria 19.1 below its 1996 peak",
    description:
      "Sorted by the drop from each country's peak, the table starts with India and South Africa. Nigeria's latest reading is above its 2018 trough.",
    h1: "Where has extreme poverty fallen furthest from its peak, and where did the latest reading turn back up?",
    shortAnswer:
      "India's headcount ratio peaked at 51.8 percent in 1987 and ends at 2.6 in 2023, a drop of 49.2 points. South Africa peaked at 47.9 in 2000 and ends at 17.4 in 2022, a drop of 30.5, and the Philippines peaked at 26.1 in 2006 and ends at 5.3 in 2023. Not every row ends at its low point: Nigeria reached 34.2 in 2018 but its latest reading is 41.8 in 2022.",
    tableCaption:
      "Headcount ratio at USD 3 a day in percent, sorted by the drop from each country's peak. Each row shows its own years.",
    sortLabel: "Sorted by the drop from peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The largest drops belong to long windows",
        paragraphs: [
          "India's window runs from 1983 to 2023, South Africa's from 1993 to 2022 and the Philippines' from 2003 to 2023. Their 49.2, 30.5 and 20.8 point drops from peak cover decades, not a few years.",
          "The next rows are shorter. Nigeria's 19.1 point drop spans 1992 to 2022, and Viet Nam's 16 spans 2008 to 2022."
        ]
      },
      {
        heading: "The latest reading is not always the low point",
        paragraphs: [
          "Nigeria's trough is 34.2 in 2018, and it ends at 41.8 in 2022. Brazil bottomed at 2.8 in 2020 and ends at 3 in 2024, and Egypt's trough of 1.2 in 2012 sits below its latest 1.4 in 2021.",
          "Five countries rose over their whole window: Germany (0.1 to 0.7), Sweden (0.4 to 0.8), Japan (0.9 to 1.2), Denmark (0.3 to 0.4) and Finland (0 to 0.2). For Germany, Denmark and Finland the latest reading is also the peak; Sweden's 2022 peak of 1.3 and Japan's 2019 peak of 1.3 are higher."
        ]
      },
      {
        heading: "What a drop from a peak measures",
        paragraphs: [
          "It is the highest reading in the window minus the latest one. It can be large even when the latest reading is not low in absolute terms: Nigeria's 41.8 remains the highest latest value in the set, despite a 19.1 point drop.",
          "It is not the same as the change from the first reading. Sweden's latest is 0.4 above its first but 0.5 below its peak. India's peak came in 1987, after its first reading, so its drop from peak is larger than its change over the window."
        ]
      }
    ],
    caveats: [
      "Windows differ: first years run from 1983 (India) to 2022 (Indonesia), and latest years from 2020 (Japan, Australia) to 2025 (Indonesia).",
      "The peak year differs by country: India 1987, Nigeria 1996, South Africa 2000, Brazil 2021.",
      "Values are rounded shares at USD 3 a day; 0 is a rounded zero, not an empty population.",
      "A drop from peak is not a fall over the whole window: Sweden, Japan, Denmark, Finland and Germany end above their first reading.",
      "The headcount does not say how far below the line people live.",
      "The series gives no cause for any rise or fall.",
      "The 34 countries are those with notes, so the median of 0.7 describes this sample only."
    ],
    definitions: [
      { term: "Headcount ratio at USD 3 a day", meaning: "The share of a country's population living below USD 3 a day, as reported by the World Bank." },
      { term: "Drop from peak", meaning: "The highest reading in the country's window minus its latest reading, in percentage points." },
      { term: "Peak year", meaning: "The year of the highest reading. It is not necessarily the first or the last year." }
    ],
    cannotAnswer: [
      "Whether the same people stayed poor from the first year to the latest.",
      "Why a country's rate rose after its trough.",
      "What the rate will be after each latest reading."
    ],
    wouldChange: [
      "A different poverty line, such as USD 2.15 or a national line.",
      "Subnational data showing the national rate hides very different regions.",
      "Annual rather than survey-year observations."
    ],
  },
  {
    slug: "renewable-electricity-where-the-share-fell",
    eyebrow: "Renewable electricity · 25 countries",
    title: "Renewable electricity: Ghana's share fell 30.034 points, far more than any other country",
    description:
      "Ghana went from 64.901 percent in 2014 to 34.867 in 2021. Brazil, Ireland and Germany ended below their 2020 peaks but above 2014.",
    h1: "Where did the renewable share fall, and where did it only retreat from a 2020 peak?",
    shortAnswer:
      "Ghana's renewable share fell from 64.901 percent in 2014 to 34.867 in 2021, a drop of 30.034 points and the largest in the set. Brazil is next: it peaked at 83.176 in 2020 and ends at 77.375, a 5.801 point retreat, though still 4.798 above 2014. Five countries end below their first reading: Ghana, Italy, Austria, Argentina and Bangladesh. Austria remains highest at 79.911.",
    tableCaption:
      "Renewable electricity output as a share of total output, sorted by the drop from each country's peak. All rows cover 2014 to 2021.",
    sortLabel: "Sorted by the drop from peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "One fall is much larger",
        paragraphs: [
          "The next largest drops are 5.801 points in Brazil, 5.235 in Ireland and 5.008 in Germany, against Ghana's 30.034.",
          "Ghana's latest 34.867 is also its trough, so the drop from peak and the fall over the window are the same move."
        ]
      },
      {
        heading: "Most rows peaked in 2020",
        paragraphs: [
          "Twelve of 25 countries have their highest share in 2020, including Brazil, Ireland, Germany, Belgium, the United Kingdom, Denmark, Argentina, France, Chile, India, Indonesia and Canada.",
          "For several of them, 2021 is below the 2020 peak but above 2014: Brazil 72.577 to 77.375, Germany 26.821 to 39.832, the United Kingdom 19.959 to 40.2 and Ireland 25.49 to 37.154."
        ]
      },
      {
        heading: "What the share hides",
        paragraphs: [
          "The share is renewable output divided by total output. A hydro-heavy grid can lose share in a dry year while its renewable generation is unchanged, and a growing grid can dilute a rising renewable total.",
          "The series does not separate output from capacity, and it gives no cause for the 2020 to 2021 retreat."
        ]
      }
    ],
    caveats: [
      "All rows cover 2014 to 2021, so the window is identical.",
      "The drop from peak compares each country's best year with 2021, not with 2014.",
      "A share can fall while renewable output rises, if total output rises faster.",
      "Ghana's 30.034 point fall is far larger than any other; the next is 5.801.",
      "Values are rounded percentages of total output.",
      "The series gives no cause for any change.",
      "These 25 grids are a sample; the mix of hydro, wind and solar differs by country."
    ],
    definitions: [
      { term: "Renewable electricity output", meaning: "Electricity from renewable sources as a share of total electricity output." },
      { term: "Drop from peak", meaning: "The highest share in the country's window minus its 2021 share, in percentage points." },
      { term: "Share of total", meaning: "The denominator is total output, so the figure also depends on non-renewable generation." }
    ],
    cannotAnswer: [
      "Whether renewable generation in absolute terms fell.",
      "What caused the 2020 to 2021 retreat.",
      "How installed capacity changed."
    ],
    wouldChange: [
      "Total generation in terawatt-hours beside the share.",
      "Installed capacity by source.",
      "A later year of observations."
    ],
  },
  {
    slug: "inflation-where-rates-came-back-down",
    eyebrow: "Inflation · 26 countries",
    title: "Inflation: Sri Lanka fell 54.485 points from its 49.721 percent peak and ended at -4.764",
    description:
      "Most countries peaked in 2022 or 2023. Ghana and Egypt still end at double-digit rates, and 17 of 26 end above their 2018 reading.",
    h1: "Where did inflation fall furthest from its peak, and where is it still above the 2018 rate?",
    shortAnswer:
      "Sri Lanka peaked at 49.721 percent in 2022 and ends at -4.764 in 2025, a fall of 54.485 points, the largest in the set. Ghana peaked at 38.107 in 2023 and still ends at 14.205, the highest latest rate, while Egypt peaked at 33.885 and ends at 14.073. Twenty-four of 26 countries peaked in 2022 or 2023, yet 17 of 26 end above their 2018 rate.",
    tableCaption:
      "Consumer price inflation in percent, sorted by the drop from each country's peak. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by the drop from peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The largest retreats",
        paragraphs: [
          "Sri Lanka's fall of 54.485 points is far larger than Ghana's 23.902 or Egypt's 19.811. Sri Lanka is also the only country whose latest rate is negative, which means consumer prices fell on average in the latest year.",
          "Ghana's latest 14.205 is still the highest in the set, and its rate is 6.396 points above 2018 despite the drop from peak."
        ]
      },
      {
        heading: "A 2022 peak almost everywhere",
        paragraphs: [
          "Twenty-four countries peak in 2022 or 2023. The exceptions are China, whose peak is 2.899 in 2019, and Bangladesh, whose peak is 10.466 in 2024.",
          "Even so, 17 of 26 end higher than in 2018. Japan rises from 0.989 to 3.172, Israel from 0.805 to 3.041, and Ireland from 0.471 to 2.21."
        ]
      },
      {
        heading: "What the rate measures",
        paragraphs: [
          "It is the annual percent change in the consumer price index. A lower rate after a peak means prices rose more slowly, not that they returned to their earlier level.",
          "A negative rate means the average basket got cheaper. It says nothing about which items changed or about wages."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "The drop from peak compares the highest rate with 2025, not with 2018.",
      "A lower inflation rate is not a lower price level.",
      "A negative rate means consumer prices fell on average; Sri Lanka ends at -4.764.",
      "Peak years differ: China 2019, Bangladesh 2024, most others 2022 or 2023.",
      "Consumer price baskets and weights differ by country.",
      "No cause is attributed to the 2022 or 2023 peaks."
    ],
    definitions: [
      { term: "Consumer price inflation", meaning: "The annual percentage change in the consumer price index." },
      { term: "Drop from peak", meaning: "The highest rate in the window minus the 2025 rate, in percentage points." },
      { term: "Deflation", meaning: "A negative inflation rate, meaning consumer prices fell on average." }
    ],
    cannotAnswer: [
      "What caused the 2022 and 2023 peaks.",
      "Whether wages kept pace with prices.",
      "Where the rate goes after 2025."
    ],
    wouldChange: [
      "The price level rather than its rate of change.",
      "A common basket across countries.",
      "Monthly rather than annual data."
    ],
  },
  {
    slug: "dpt-coverage-where-it-fell",
    eyebrow: "DPT immunization · 46 countries",
    title: "DPT coverage: the Philippines is 18 points below its 2023 peak, Argentina 13 below its 2017 peak",
    description:
      "Twenty-eight of 46 countries ended lower than in 2017. Brazil, India and Nigeria end at their highest reading.",
    h1: "Where did DPT coverage fall furthest, and how much of it came back?",
    shortAnswer:
      "The Philippines peaked at 89 percent in 2023 and ends at 71 in 2024, a drop of 18 points, after a 2021 trough of 69. Argentina's peak was its first year, 88 in 2017, and it ends at 75 after touching 66 in 2023. Indonesia peaked at 91 in 2022 and ends at 78. Twenty-eight of 46 countries end below their 2017 reading, while Nigeria rose from 55 to 67.",
    tableCaption:
      "DPT immunization coverage in percent, sorted by the drop from each country's peak. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by the drop from peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The largest retreats",
        paragraphs: [
          "After the Philippines (18) and Argentina (13), Indonesia gives back 13 points from its 2022 peak of 91 and South Africa 12 from its 2021 peak of 86. South Africa ends at 74.",
          "Mexico peaked at 88 in 2018 and ends at 78, a drop of 10."
        ]
      },
      {
        heading: "Some countries end at their high",
        paragraphs: [
          "Brazil ends at 91 in 2024, its peak, up from 83. India ends at 94, also its peak, after a 2020 trough of 85. Nigeria rose from 55 to 67 and is at 67 in both 2023 and 2024.",
          "Viet Nam shows the largest swing: 94 in 2017, 65 in 2023, then 97 in 2024, which is its peak."
        ]
      },
      {
        heading: "What coverage counts",
        paragraphs: [
          "It is the share of children who received three doses of the DPT vaccine, a national estimate. It is not the share protected, since vaccine effectiveness and timing matter, and it says nothing about outbreaks.",
          "Many rows reach their trough in 2020 or 2021; the series does not say why."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "The drop from peak compares the highest reading with 2024, not with 2017.",
      "Coverage is a national estimate, rounded to whole percent.",
      "Peak years differ: Argentina 2017, Indonesia 2022, the Philippines 2023.",
      "Three doses is not the same as full protection; timing and vaccine effectiveness matter.",
      "No cause is given for any fall or rise.",
      "The 46 countries are a sample; the median latest reading is 94."
    ],
    definitions: [
      { term: "DPT immunization coverage", meaning: "The share of children who received three doses of diphtheria, pertussis and tetanus vaccine." },
      { term: "Drop from peak", meaning: "The highest coverage in the window minus the 2024 reading, in percentage points." },
      { term: "Trough", meaning: "The lowest reading in the window; for many countries it falls in 2020 or 2021." }
    ],
    cannotAnswer: [
      "Why coverage fell in a country.",
      "How many children were vaccinated late but eventually.",
      "How many cases of these diseases followed."
    ],
    wouldChange: [
      "Doses by age and timeliness.",
      "Survey evidence on why children were missed.",
      "A common year for every country."
    ],
  },
  {
    slug: "maternal-mortality-the-latest-picture",
    eyebrow: "Maternal mortality · 26 countries",
    title: "Maternal mortality: Ghana ends at 234 per 100,000 live births, the median country at 8",
    description:
      "Kenya is next at 149 and Indonesia at 140. Australia and Israel end at 2, and 19 of 26 countries fell from their first reading.",
    h1: "How wide is the maternal mortality gap across these 26 countries?",
    shortAnswer:
      "The latest ratio runs from 2 per 100,000 live births in Australia and Israel to 234 in Ghana, with a median of 8 across 26 countries. Ghana fell from 296, Kenya from 196 to 149 and Bangladesh from 191 to 115. Nineteen countries fell, two rose and five were flat; Brazil is the highest of the risers at 67.",
    tableCaption:
      "Maternal mortality ratio per 100,000 live births, latest reading, highest first. All rows cover 2016 to 2023.",
    sortLabel: "Sorted by latest reading, highest first.",
    sections: [
      {
        heading: "Five countries sit far above the median",
        paragraphs: [
          "Ghana 234, Kenya 149, Indonesia 140, Bangladesh 115 and India 80 are far above the median of 8. Ghana's latest is still its lowest reading, after 296 in 2016.",
          "Several of these are down from 2021 peaks: Indonesia 226, Bangladesh 194, India 155 and Colombia 147. Their latest values are 140, 115, 80 and 59."
        ]
      },
      {
        heading: "The bottom of the table",
        paragraphs: [
          "Australia and Israel end at 2, Japan and Spain at 3, and Belgium, Germany, Denmark and Ireland at 4. At these levels a few deaths move the ratio substantially, so the small differences between them should not be over-read.",
          "Canada is flat at 12, though it peaked at 17 in 2020, and the United Kingdom ends at 8 after a 15 peak in 2022."
        ]
      },
      {
        heading: "What the ratio measures",
        paragraphs: [
          "It is maternal deaths per 100,000 live births. It is a ratio, not a count of deaths, and it says nothing about the cause or the quality of care.",
          "It is a national average, and registration quality differs, so low values can reflect both good outcomes and small numbers."
        ]
      }
    ],
    caveats: [
      "All rows cover 2016 to 2023.",
      "Values are rounded ratios per 100,000 live births, not counts.",
      "At low ratios a few deaths move the number substantially.",
      "Registration and reporting of maternal deaths differ by country.",
      "Nineteen of 26 countries fell, two rose and five were flat.",
      "The series gives no cause for any change.",
      "A national average hides differences by region and income."
    ],
    definitions: [
      { term: "Maternal mortality ratio", meaning: "Maternal deaths per 100,000 live births in a period." },
      { term: "Latest reading", meaning: "The 2023 value in each country's note." },
      { term: "Median", meaning: "The middle of the 26 latest readings; half are above it and half below." }
    ],
    cannotAnswer: [
      "Whether every maternal death was recorded.",
      "What caused a country's ratio to rise or fall.",
      "How care differs within a country."
    ],
    wouldChange: [
      "Better death registration.",
      "Cause-of-death data.",
      "Subnational estimates."
    ],
  },
  {
    slug: "health-spending-who-moved-fastest",
    eyebrow: "Health spending · 27 countries",
    title: "Health spending: Korea rose 27.63 percent, Ghana fell 13.08",
    description:
      "Korea went from 6.798 to 8.677 percent of GDP. Germany ends highest at 12.267, Bangladesh lowest at 2.17, and 17 of 27 countries rose.",
    h1: "Which countries moved fastest in health spending, and does the ranking match the level?",
    shortAnswer:
      "Korea leads the relative rise, 27.63 percent, from 6.798 percent of GDP in 2017 to 8.677 in 2024. China rose 21.72 percent and Morocco 19.09. Ghana fell 13.08 percent, from 3.39 to 2.947, the largest fall. Germany ends highest at 12.267 and Bangladesh lowest at 2.17, with a median of 9.221.",
    tableCaption:
      "Current health expenditure as a percent of GDP, sorted by relative change. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change, highest first.",
    sections: [
      {
        heading: "Fast rises",
        paragraphs: [
          "Korea's 1.878 point gain is the largest in points as well as percent, from 6.798 to 8.677. China gains 1.061 points and Morocco 0.972.",
          "Chile and the United Kingdom follow at 15.85 and 14.72 percent, from 9.091 to 10.531 and 9.705 to 11.133."
        ]
      },
      {
        heading: "The fastest riser is past its peak",
        paragraphs: [
          "Korea peaked at 8.86 in 2022 and ends 0.183 below it. The United Kingdom peaked at 12.104 in 2020 and Canada at 13.017, ending at 11.133 and 11.31. Spain peaked at 10.795 and ends at 9.221.",
          "Ghana's fall comes from a 4.433 peak in 2020: it ends at 2.947."
        ]
      },
      {
        heading: "What percent of GDP measures",
        paragraphs: [
          "It is health spending relative to the size of the economy, not spending per person or the care bought with it. A shrinking GDP can raise the share without more spending.",
          "Countries at 12.267 and 2.17 differ by a wide margin the series does not explain, and no outcome is attached."
        ]
      }
    ],
    caveats: [
      "Windows differ: most rows run from 2016 to 2023, while Korea, Chile, the United Kingdom, Austria, Germany, Canada, France, Italy, Denmark and Ireland run from 2017 to 2024.",
      "The share is health spending divided by GDP, not a dollar amount or a per-person figure.",
      "A higher share is not evidence of better health outcomes.",
      "Relative change rewards a low base: Ghana's 13.08 percent fall is 0.4435 points.",
      "Values are rounded percentages of GDP.",
      "No cause is given for any change.",
      "The 27 countries are a sample of economies."
    ],
    definitions: [
      { term: "Current health expenditure", meaning: "Total spending on health care goods and services as a share of GDP." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." },
      { term: "GDP denominator", meaning: "The size of the economy, so the share moves when either spending or GDP moves." }
    ],
    cannotAnswer: [
      "Whether people received better care.",
      "How spending splits between public and private.",
      "What a country gets for its spending."
    ],
    wouldChange: [
      "Spending per person in constant dollars.",
      "A breakdown by financing source.",
      "Outcome measures such as life expectancy."
    ],
  },
  {
    slug: "labour-force-participation-who-moved-fastest",
    eyebrow: "Labor force participation · 25 countries",
    title: "Labor force participation: India rose 6.05 percent, Ghana fell 10.35",
    description:
      "India gained 3.176 points to 55.658. Indonesia ends highest at 67.965, Egypt lowest at 44.568, and 13 of 25 countries ended lower.",
    h1: "Who moved fastest in labor force participation, and does the percentage match the points?",
    shortAnswer:
      "India leads the relative rise, 6.05 percent, from 52.482 percent in 2018 to 55.658 in 2025, a gain of 3.176 points. Denmark is next at 4.89 percent, 3.029 points, to 64.935. Ghana fell furthest, 10.35 percent, from 65.282 to 58.524, a loss of 6.758 points. Indonesia ends highest at 67.965 and Egypt lowest at 44.568.",
    tableCaption:
      "Labor force participation rate in percent, sorted by relative change. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by relative change from 2018 to 2025, highest first.",
    sections: [
      {
        heading: "India's rise leads",
        paragraphs: [
          "India's 3.176 point gain is also the largest in points, from a 2020 trough of 51.547. Denmark gained 3.029 points and Ireland 2.702.",
          "Argentina ends at 61.913, which is the median, after a 2020 trough of 56.023."
        ]
      },
      {
        heading: "Ghana and China fall most",
        paragraphs: [
          "Ghana falls 6.758 points to 58.524, and China 3.259 to 64.551. Switzerland falls 1.828 to 66.747 and still ends second highest.",
          "Brazil's 2020 trough is 60.479; it recovers to 63.139 but remains below its 2018 reading of 64.501."
        ]
      },
      {
        heading: "What the rate counts",
        paragraphs: [
          "It is the share of the working-age population that is employed or actively looking for work. It is not an employment rate, and a fall can mean people stopped looking.",
          "It hides differences by sex, age and education, which a national average cannot show."
        ]
      }
    ],
    caveats: [
      "All rows cover 2018 to 2025.",
      "Being in the labor force means working or looking, so people who stopped looking are outside the rate.",
      "Definitions of working age and survey methods differ by country.",
      "Thirteen of 25 countries end below their first reading.",
      "Relative change is small here because the bases are large, 43.299 to 68.575.",
      "The rate does not explain why participation moved.",
      "National averages hide differences by sex and age."
    ],
    definitions: [
      { term: "Labor force participation rate", meaning: "The employed plus the unemployed who are actively looking, as a share of the working-age population." },
      { term: "Labor force", meaning: "People with work plus people without work who are available and looking." },
      { term: "Relative change", meaning: "The change divided by the 2018 rate, in percent." }
    ],
    cannotAnswer: [
      "Whether people who entered the labor force found work.",
      "How wages, hours or job quality changed.",
      "Why participation rose or fell."
    ],
    wouldChange: [
      "Rates split by sex and age.",
      "The employment-to-population ratio.",
      "Hours worked and wage data."
    ],
  },
  {
    slug: "electricity-use-who-moved-fastest",
    eyebrow: "Electric power use · 25 countries",
    title: "Electricity use: Indonesia rose 69.1 percent, Germany fell 11.09",
    description:
      "China added 2,466.694 kWh per person, the largest absolute gain. Finland remains highest at 15,056.932, Kenya lowest at 195.294.",
    h1: "Who moved fastest in electricity use per person, and does that match the absolute change?",
    shortAnswer:
      "Indonesia rose 69.1 percent, from 952.77 to 1,611.123 kWh per person, the largest relative rise. China rose 53.96 percent, from 4,571.042 to 7,037.737, which is 2,466.694 kWh, the largest absolute gain. Germany fell 11.09 percent, from 6,815.821 to 6,060.06, the largest relative fall. Finland ends highest at 15,056.932 and Kenya lowest at 195.294.",
    tableCaption:
      "Electric power consumption in kWh per person, sorted by relative change. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change, highest first.",
    sections: [
      {
        heading: "Percent and kWh disagree",
        paragraphs: [
          "Indonesia's 658.353 kWh gain is far smaller than China's 2,466.694 or India's 304.638, yet it ranks first because it starts at 952.77.",
          "Ghana rose 46.24 percent, 189.043 kWh, and Bangladesh 43.28 percent, 190.93 kWh. Ghana ends at 597.896 and Bangladesh at 632.096."
        ]
      },
      {
        heading: "The heavy users mostly fell",
        paragraphs: [
          "Finland fell 4.74 percent to 15,056.932, Canada 5.88 to 14,654.64, Belgium 10.13 to 6,963.115 and Germany 11.09 to 6,060.06. Nine of 25 end lower.",
          "Korea is the exception among the top consumers: it rose 6.66 percent to 12,071.322, after a 2024 peak of 12,234.589."
        ]
      },
      {
        heading: "What kWh per person averages",
        paragraphs: [
          "It divides total electricity consumption by population and mixes households, industry, offices and grid losses. A high value can be industry, not comfort.",
          "It is not access or reliability, and it gives no cause for a rise or fall."
        ]
      }
    ],
    caveats: [
      "Windows differ: most rows run from 2017 to 2024; Brazil, Colombia, Denmark, Ireland, Korea, Israel, Chile, Mexico, Italy, Australia, Spain, Austria, Switzerland, Finland, Canada, Belgium and Germany run from 2018 to 2025.",
      "Values are rounded averages in kWh per person.",
      "Per-capita consumption hides industry, households and grid losses.",
      "Nine of 25 countries end below their first reading.",
      "Relative change rewards a low base: Ghana's 46.24 percent is 189.043 kWh, China's 53.96 is 2,466.694.",
      "The series gives no reason for any change.",
      "The 25 countries are a sample of grids."
    ],
    definitions: [
      { term: "Electric power consumption per capita", meaning: "Total electricity consumed divided by population, in kilowatt-hours." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." },
      { term: "kWh", meaning: "Kilowatt-hours, a unit of electrical energy." }
    ],
    cannotAnswer: [
      "How much power goes to industry rather than households.",
      "Whether everyone has access or reliable supply.",
      "Why consumption rose or fell."
    ],
    wouldChange: [
      "A sector split of consumption.",
      "Access, outage and price data.",
      "Population revisions."
    ],
  },
  {
    slug: "energy-use-who-moved-fastest",
    eyebrow: "Energy use · 25 countries",
    title: "Energy use: Indonesia rose 34.05 percent, Germany fell 23.62",
    description:
      "Eighteen of 25 countries used less per person at the end. Canada remains highest at 7,119.377 kg of oil equivalent, Bangladesh lowest at 288.333.",
    h1: "Who moved fastest in energy use per person, and where did the level fall?",
    shortAnswer:
      "Indonesia rose 34.05 percent, from 760.78 to 1,019.844 kg of oil equivalent per person, the largest relative rise. China followed at 32.98, from 2,215.895 to 2,946.807, and India at 20.09. Germany fell 23.62 percent, from 3,763.196 to 2,874.383, the largest fall. Canada ends highest at 7,119.377 and Bangladesh lowest at 288.333.",
    tableCaption:
      "Energy use per person in kg of oil equivalent, sorted by relative change. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by relative change from 2017 to 2024, highest first.",
    sections: [
      {
        heading: "Rises from lower levels",
        paragraphs: [
          "Indonesia, China, India, Ghana and Bangladesh rose between 9.85 and 34.05 percent. Their latest values, 1,019.844, 2,946.807, 776.537, 394.919 and 288.333, are all below Canada's 7,119.377.",
          "Bangladesh peaked at 308.101 in 2022 and ends at 288.333, so its rise over the window is smaller than its peak."
        ]
      },
      {
        heading: "Falls at the high end",
        paragraphs: [
          "Canada fell 13.06 percent, from 8,188.39 to 7,119.377, and Finland 6.97 percent, from 6,070.158 to 5,647.367. Belgium fell 16.18 and Germany 23.62.",
          "Eighteen of 25 end lower. The United Kingdom's 21.2 percent fall takes it from 2,659.076 to 2,095.412."
        ]
      },
      {
        heading: "What kg of oil equivalent measures",
        paragraphs: [
          "It converts different fuels to a common energy scale. It measures quantity, not price, source or emissions.",
          "It is an average per person and hides industry, transport and households. No cause is given for any change."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "Values are rounded kg of oil equivalent per person.",
      "The unit aggregates different fuels and does not show the mix.",
      "Eighteen of 25 countries end lower; the ranking starts with the rise, not the fall.",
      "Per-capita averages hide industry, transport and households.",
      "The series gives no reason for the change.",
      "The 25 countries are a sample of energy systems."
    ],
    definitions: [
      { term: "Energy use per capita", meaning: "Primary energy use divided by population, in kilograms of oil equivalent." },
      { term: "Kg of oil equivalent", meaning: "A unit that puts oil, gas, coal and other fuels on one energy scale, using the energy content of a kilogram of oil." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "What fuels make up the total.",
      "Whether the energy is clean or affordable.",
      "Why a country's use rose or fell."
    ],
    wouldChange: [
      "A fuel mix breakdown.",
      "Sector-level consumption.",
      "Prices and efficiency data."
    ],
  },
  {
    slug: "population-where-it-is-shrinking",
    eyebrow: "Population · 47 countries",
    title: "Population: three countries shrank, and China is furthest below its peak",
    description:
      "Japan, Poland and Italy end below their 2018 totals. China still grew over the window but sits 5.775 million below its 2021 peak.",
    h1: "Which populations are shrinking, and which have only turned?",
    shortAnswer:
      "Three of 47 countries end below their first reading: Japan falls 3.444 million to 123.367, Poland 1.539 to 36.436 and Italy 0.962 to 58.916. China is not one of them: it rose from 1,402.76 million in 2018 to 1,406.585 in 2025, yet its 2021 peak of 1,412.36 is 5.775 above the latest level. Sri Lanka is 0.425 below its 2022 peak, Korea 0.152 below its 2020 peak and Thailand 0.115 below its 2022 peak.",
    tableCaption:
      "Population in millions, sorted by distance below each country's peak. Every row compares 2018 with 2025.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The three falls",
        paragraphs: [
          "Japan loses the most people, 3.444 million, from 126.811 to 123.367. Poland loses the largest share, 4.05 percent, from 37.975 to 36.436. Italy's fall is 0.962 million, or 1.61 percent, to 58.916.",
          "Each of the three ends at its lowest reading in the window: the troughs are all 2025. The windows are identical, 2018 to 2025, so no country had more time to fall than another."
        ]
      },
      {
        heading: "A peak is not a trend",
        paragraphs: [
          "China peaked at 1,412.36 in 2021 and ends at 1,406.585, a drop of 5.775, even though 2025 is 3.825 above 2018. Its trough is the first year, 1,402.76.",
          "Sri Lanka, Korea and Thailand follow the same shape at smaller scale: each is below its peak but above its first reading. Korea peaked at 51.836 in 2020 and Sri Lanka at 22.181 in 2022."
        ]
      },
      {
        heading: "What a total counts",
        paragraphs: [
          "It is a mid-year estimate of residents, not a count of citizens, and it has no age structure. A stable total can hide a shrinking working-age group and a growing older one.",
          "Births, deaths and migration are not separated, so the total cannot say why a country grew or shrank. India remains the largest at 1,463.866 million and Ireland the smallest at 5.484, with a median of 51.385."
        ]
      }
    ],
    caveats: [
      "All 47 rows span 2018 to 2025, so the three declines are measured over the same eight annual readings.",
      "Values are mid-year estimates in millions, rounded, and revised after censuses or register updates.",
      "Japan, Poland and Italy fall while the other 44 rise, so the set is not a picture of world population.",
      "Births, deaths and net migration are not shown, so no cause is attached to any change.",
      "A peak year can sit in the middle of a growing series: China's 2021 high is neither its first nor its last reading.",
      "The total says nothing about age, sex or where inside a country people live.",
      "These 47 countries are a sample with notes, not every country, so the median of 51.385 describes this sample."
    ],
    definitions: [
      { term: "Population", meaning: "Mid-year resident population in millions, as reported by the source." },
      { term: "Peak", meaning: "The highest reading in a country's window. For Japan, Poland and Italy it is the first year." },
      { term: "Distance below peak", meaning: "Peak minus latest reading, in millions. It is not the same as the change since the first year." }
    ],
    cannotAnswer: [
      "Whether a country's population will keep falling after 2025.",
      "Whether a change came from births, longer lives or migration.",
      "How the age structure inside each total shifted."
    ],
    wouldChange: [
      "Birth, death and net migration components for each country.",
      "Age pyramids and dependency ratios.",
      "A longer window that shows whether China's turn persists."
    ],
  },
  {
    slug: "urban-share-where-it-fell",
    eyebrow: "Urban population share · 25 countries",
    title: "Urban share: 24 of 25 countries rose, and Israel fell 0.067 points",
    description:
      "Israel is the only country below its 2018 share. Switzerland added the most points, 6.435, and Bangladesh rose fastest in relative terms, 8.92 percent.",
    h1: "Which country became less urban, and how large is the one fall?",
    shortAnswer:
      "Israel is the only fall: from 91.646 percent in 2018 to 91.578 in 2025, a drop of 0.067 points, or 0.07 percent. Its low point is 91.498 in 2022, so it has risen slightly since. Switzerland added the most points, 6.435, to 85.727, and Bangladesh had the fastest relative rise, 8.92 percent, from 30.518 to 33.24. Argentina remains highest at 92.352 and Bangladesh lowest, with a median of 80.515.",
    tableCaption:
      "Urban population as a share of total population in 2025, sorted by distance below each country's peak.",
    sortLabel: "Ordered by how far the latest share sits below the peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The single fall",
        paragraphs: [
          "Israel's 0.067 point drop is smaller than the rounding of most shares. Its series reaches 91.498 in 2022 and ends at 91.578, still below 2018 but above the trough.",
          "Calling that a country becoming less urban is a stretch. It is a change of 0.067 points on a share near its 2022 trough of 91.498, and the direction reversed after 2022."
        ]
      },
      {
        heading: "The largest moves are elsewhere",
        paragraphs: [
          "Switzerland's 6.435 point gain is the largest in the set, taking it from 79.292 to 85.727, an 8.12 percent rise. Japan added 0.6624 points to 92.3 and Argentina 0.5839 to 92.352.",
          "Bangladesh's relative lead is a low-base effect: 8.92 percent is 2.722 points, from 30.518 to 33.24. Ghana added 3.706 points, more than Bangladesh, at 6.71 percent."
        ]
      },
      {
        heading: "What urban means",
        paragraphs: [
          "The label is a national classification, not a physical measure. A town counted as urban in one country may be rural in another, so the levels are not strictly comparable across borders.",
          "The share also says nothing about housing, services or congestion. It counts where people live, not how."
        ]
      }
    ],
    caveats: [
      "All 25 rows cover 2018 to 2025, so Israel's fall is measured over the same window as every rise.",
      "Values are rounded national estimates, and 0.067 points is close to the rounding margin.",
      "Each country classifies urban by its own criteria, so the shares of 92.352 in Argentina and 33.24 in Bangladesh are not measured the same way.",
      "Twenty-four countries rose and Israel fell; no other country ends below its first reading.",
      "A rising share can come from urban growth or rural decline, which the series does not separate.",
      "No reason is given for the Israeli reversal or for any rise.",
      "A national share hides the number, size and density of cities."
    ],
    definitions: [
      { term: "Urban population share", meaning: "The share of the population living in areas the national authority classifies as urban." },
      { term: "Percentage points", meaning: "The difference between two shares, not a percent change. A move from 79.292 to 85.727 is 6.435 points." },
      { term: "Peak", meaning: "The highest reading in a country's window. For 24 countries it is 2025; for Israel it is 2018." }
    ],
    cannotAnswer: [
      "Whether people in fast-growing cities have better services or housing.",
      "What drove the Israeli share down or the others up.",
      "How large or dense the cities behind each share are."
    ],
    wouldChange: [
      "A harmonized definition of urban across countries.",
      "City-level population data rather than one national share.",
      "Migration and natural increase separated."
    ],
  },
  {
    slug: "business-density-where-it-fell",
    eyebrow: "New business density · 25 countries",
    title: "New business density: Denmark fell 30.57 percent, and China is 4.478 below its peak",
    description:
      "Seven of 25 countries end below their first reading. China still ends 1.642 above 2017 but is furthest below its 2023 peak.",
    h1: "Where have business registrations fallen, and where is it only a fall from the peak?",
    shortAnswer:
      "Seven of 25 countries end below their first reading, led by Denmark, from 9.864 in 2017 to 6.849 in 2024, a 30.57 percent fall, and Switzerland, 4.353 in 2015 to 3.127 in 2022, down 28.16 percent. China is furthest below its peak: 20.068 in 2023 to 15.591 in 2024, a drop of 4.478, though 2024 is still 1.642 above 2017. Chile is 2.381 below its 2021 peak but up 50.03 percent over its window.",
    tableCaption:
      "New business registrations per 1,000 people, sorted by distance below each country's peak. Windows differ by country.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Two kinds of fall",
        paragraphs: [
          "Denmark loses 3.015 registrations per 1,000 people between its first and latest year, and Switzerland 1.226. Ghana falls 12.41 percent to 1.37, Bangladesh 12.2 percent to 0.065 and Ireland 4.85 percent to 6.646. These are falls from the first reading.",
          "China, Chile, Belgium and the United Kingdom end above their first reading but below their peak. The UK's 20.152 peak in 2023 is 0.961 above its 2024 level of 19.191, and its gain since 2017 is 4.187."
        ]
      },
      {
        heading: "Where the latest reading is the peak",
        paragraphs: [
          "Six countries end at their highest value, including Kenya at 1.734, Brazil at 6.667 and Australia at 18.061. They sort at the bottom of this table with a distance of zero, not because they fell.",
          "The spread remains wide: the United Kingdom ends at 19.191 and Bangladesh at 0.065, with a median of 3.09 across the 25 countries."
        ]
      },
      {
        heading: "What a registration counts",
        paragraphs: [
          "It counts formal company registrations, not every enterprise. A country with a low count may have many unregistered firms rather than few firms.",
          "The register also does not say whether a business survived. Entry is recorded; exit and employment are not."
        ]
      }
    ],
    caveats: [
      "Windows differ: first years run from 2015 to 2017 and latest years from 2022 to 2024, so no two countries need share a year.",
      "Values are rounded registrations per 1,000 people.",
      "Registers cover formal companies only, and what each register counts differs by country.",
      "Seven countries end lower, but this table starts with China's 4.478 fall from peak, not with a fall over its window.",
      "No reason is given for any change in registrations.",
      "A registration does not record survival, size or employment.",
      "The 25 countries are a sample of registries, so the median of 3.09 describes this sample."
    ],
    definitions: [
      { term: "New business density", meaning: "Newly registered businesses in a year per 1,000 people." },
      { term: "Peak", meaning: "The highest reading in a country's window. China's is 2023, not its latest year." },
      { term: "Relative change", meaning: "The change divided by the first reading. A small base, such as Egypt's 0.0635, produces a large percentage." }
    ],
    cannotAnswer: [
      "How many of the registered businesses survived.",
      "How large the informal sector is.",
      "Why registrations moved in any country."
    ],
    wouldChange: [
      "Business survival rates.",
      "Survey data on informal enterprises.",
      "Harmonized register coverage across countries."
    ],
  },
  {
    slug: "labour-force-participation-where-it-fell",
    eyebrow: "Labor force participation · 25 countries",
    title: "Labor force participation: Ghana fell 6.758 points, the largest drop",
    description:
      "Thirteen of 25 countries end lower. Bangladesh is 3.077 below its 2022 peak but only 0.119 below 2018.",
    h1: "Where has labor force participation fallen, and where is the latest reading still a peak?",
    shortAnswer:
      "Ghana falls 6.758 points, from 65.282 in 2018 to 58.524 in 2025, or 10.35 percent, the largest drop. China is next, down 3.259 to 64.551. Thirteen of 25 countries end lower. At the other end, India rises 6.05 percent to 55.658, Japan 3.26 percent to 63.448 and Denmark 3.029 points to 64.935; India and Japan end at their highest reading in the window. Bangladesh is 3.077 below its 2022 peak yet only 0.119 below 2018.",
    tableCaption:
      "Labor force participation in percent, sorted by distance below each country's peak. All rows cover 2018 to 2025.",
    sortLabel: "Ordered by how far the latest rate sits below the peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Falls larger than the first-to-last gap",
        paragraphs: [
          "Bangladesh peaked at 61.873 in 2022 and ends at 58.796, so its distance from peak is 3.077 while its change since 2018 is only -0.119. Brazil is 1.748 below a 2019 peak of 64.887 and ends 1.362 below 2018.",
          "Ireland is the mirror image: it ends 2.702 points above 2018 but 1.34 below its 2023 peak of 66.184."
        ]
      },
      {
        heading: "The bottom of the table is not a fall",
        paragraphs: [
          "India (52.482 to 55.658) and Japan (61.446 to 63.448) end at their peak, so their distance from peak is zero and they sort last. Denmark (61.906 to 64.935) rose 3.029 points but is 0.11 below its 2024 peak of 65.045, and Israel is 0.005 below its 2024 peak.",
          "The range is wide: Egypt ends lowest at 44.568 and Indonesia highest at 67.965, with a median of 61.913."
        ]
      },
      {
        heading: "What the rate counts",
        paragraphs: [
          "It is the share of the working-age population that is employed or actively looking. It is not an employment rate, and a fall can mean fewer people looking rather than fewer people working.",
          "It hides differences by sex, age and education, and the source does not separate them here."
        ]
      }
    ],
    caveats: [
      "All 25 rows cover 2018 to 2025.",
      "Values are rounded national rates, and survey definitions differ by country.",
      "Thirteen countries end below their first reading and 12 above; the ranking starts with the largest fall.",
      "Participation is not employment: people without work who are not looking are excluded.",
      "Distance from peak and change since 2018 answer different questions, as Bangladesh shows.",
      "No cause is given for any rise or fall.",
      "National averages hide differences by sex and age."
    ],
    definitions: [
      { term: "Labor force participation rate", meaning: "The employed plus the people actively looking, as a share of the working-age population." },
      { term: "Peak", meaning: "The highest reading in a country's window. India and Japan reach theirs in 2025." },
      { term: "Percentage points", meaning: "The difference between two rates. Ghana's 6.758 point fall is a 10.35 percent relative fall." }
    ],
    cannotAnswer: [
      "Whether the people who entered the labor force found work.",
      "How wages, hours or job quality changed.",
      "Why participation rose in some countries and fell in others."
    ],
    wouldChange: [
      "Rates split by sex and age.",
      "The employment-to-population ratio alongside participation.",
      "Hours worked and wage data."
    ],
  },
  {
    slug: "electricity-access-who-moved-fastest",
    eyebrow: "Electricity access · 25 countries",
    title: "Electricity access: Ghana rose from 79 to 91.9 percent and still ends lowest",
    description:
      "Ghana's 12.9 point rise is the largest. Argentina is the only clear fall, from 100 to 98.4, and 18 countries are flat at 100.",
    h1: "Who moved fastest on electricity access, and what does a flat 100 hide?",
    shortAnswer:
      "Ghana rises 12.9 points, 16.33 percent, from 79 in 2017 to 91.9 in 2024, the largest move, and still ends lowest. Bangladesh follows at 13.07 percent, from 88 to 99.5, and India at 8.82 percent, from 91.8 to 99.9. Eighteen countries are flat, all but Brazil at 100. Argentina is the largest fall, from 100 to 98.4, down 1.6 percent, and Chile falls 0.7 points to 99.",
    tableCaption:
      "Electricity access in percent, sorted by relative change. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by relative change from 2017 to 2024, highest first.",
    sections: [
      {
        heading: "The movers start below the ceiling",
        paragraphs: [
          "Ghana gains 12.9 points and Bangladesh 11.5, but Bangladesh ends at 99.5 and Ghana at 91.9. The country that improved most in points is still the least connected in the set.",
          "India gains 8.1 points to 99.9. The point ranking and the percentage ranking agree at the top here, because all three start far below 100."
        ]
      },
      {
        heading: "Flat rows and two reversals",
        paragraphs: [
          "Eighteen countries are flat, and all but Brazil report 100 in both years. A flat row at the ceiling says nothing about reliability, only that the modelled share rounds to 100.",
          "Argentina falls 1.6 points to 98.4, from a 2017 peak of 100. Chile falls 0.7 to 99, from a 2018 peak of 100. Indonesia and Colombia also touched 100, in 2022 and 2021, and end at 99.9 and 98.9."
        ]
      },
      {
        heading: "Access is not reliability",
        paragraphs: [
          "The share counts whether a household has access to a source, not how many hours it works, how stable the voltage is or what it costs.",
          "It also hides who within a country is unconnected, and it says nothing about how much power anyone uses."
        ]
      }
    ],
    caveats: [
      "All 25 rows cover 2017 to 2024.",
      "Values are rounded shares, so 100 can stand for anything that rounds to 100.",
      "Eighteen countries are flat, all but Brazil at exactly 100; five rose and two fell.",
      "Access to a source is not uninterrupted or affordable supply.",
      "Argentina and Chile each end below 100 after a peak of 100.",
      "No reason is given for the remaining gaps.",
      "A national average hides who lacks access inside a country."
    ],
    definitions: [
      { term: "Electricity access", meaning: "The estimated share of people who can use an electricity source." },
      { term: "Rounded 100", meaning: "A reported value at the ceiling. It does not prove that every household is connected." },
      { term: "Relative change", meaning: "The change divided by the first reading. Ghana's 12.9 points are 16.33 percent of 79." }
    ],
    cannotAnswer: [
      "Whether the supply is reliable or affordable.",
      "Who inside a country lacks access.",
      "How much electricity each household uses."
    ],
    wouldChange: [
      "Outage and hours-of-supply data.",
      "Household survey data on cost and quality.",
      "Consumption per person read alongside access."
    ],
  },
  {
    slug: "exports-where-the-total-fell",
    eyebrow: "Exports · 40 countries",
    title: "Exports: every country here ends above its first reading, and Norway is 0.09 below its 2022 peak",
    description:
      "Nine countries are below their peak. Norway peaked at 0.331 trillion USD in 2022 and ends at 0.241, still up 41.98 percent since 2018.",
    h1: "Where have exports fallen from their peak, and why is no country below its first reading?",
    shortAnswer:
      "All 40 countries end at or above their first reading. Sorted by distance from peak, Norway leads: 0.331 trillion USD in 2022 falls to 0.241 in 2025, a drop of 0.09, yet the latest is 41.98 percent above 2018. Saudi Arabia is 0.066 below its 2022 peak and Australia 0.045 below 2023. Canada ends 0.015 below its 2022 peak, at 0.727.",
    tableCaption:
      "Exports of goods and services in trillions of current US dollars, sorted by distance below each country's peak.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "A fall from peak is not a fall over the window",
        paragraphs: [
          "Norway's 0.09 drop from peak still leaves it 0.0712 above its first reading of 0.17. Saudi Arabia's 0.066 drop leaves it 0.0649 above 0.315, and Australia's 0.045 drop leaves it 0.1055 above 0.313.",
          "The ranking by distance from peak and the ranking by relative change disagree: Norway tops this table with a 41.98 percent rise, while Uganda, at the bottom with a distance of zero, rose 166 percent from 0.005 to 0.013."
        ]
      },
      {
        heading: "Most latest readings are also the peak",
        paragraphs: [
          "Most countries end at their highest value. France ends largest at 1.124, ahead of the Netherlands at 1.075 and Singapore at 1.074, while Uganda is smallest at 0.013 and Tanzania at 0.017.",
          "Ghana starts in 2017 and ends in 2024; every other row runs 2018 to 2025. The median latest value is 0.33."
        ]
      },
      {
        heading: "What a current-dollar total leaves out",
        paragraphs: [
          "Values are in current US dollars, so they mix volumes with prices and exchange rates. A country can export more goods and record fewer dollars if prices fall or its currency weakens.",
          "The total says nothing about what is exported, who captures the value, or how much is imported components."
        ]
      }
    ],
    caveats: [
      "Ghana runs from 2017 to 2024; every other row runs from 2018 to 2025.",
      "The totals are current-dollar trillions, so neither inflation nor purchasing power is removed.",
      "All 40 rows end at or above their first reading, so the fall in this table is always a fall from peak.",
      "Prices, exchange rates and volumes are mixed inside the dollar total and are not separated.",
      "A small base inflates percentages: Uganda's 166 percent is a gain of 0.008 trillion USD.",
      "No reason is given for any peak or rebound.",
      "The 40 countries are a sample of world trade, not every exporter."
    ],
    definitions: [
      { term: "Exports of goods and services", meaning: "Goods and services sold abroad, valued in current US dollars." },
      { term: "Peak", meaning: "The highest reading in a country's window. Norway's is 2022 and Australia's is 2023." },
      { term: "Current US dollars", meaning: "Values at market exchange rates without removing price inflation." }
    ],
    cannotAnswer: [
      "Whether more was exported in volume terms, because prices and exchange rates are not separated here.",
      "What caused a country's exports to peak or fall back.",
      "How exports are split across industries, firms or destinations."
    ],
    wouldChange: [
      "A volume or constant-price series.",
      "Exports broken down by product and trading partner.",
      "Exports as a share of GDP, to compare countries of very different size."
    ],
  },
  {
    slug: "imports-where-the-total-fell",
    eyebrow: "Imports · 47 countries",
    title: "Imports: Sri Lanka is the only country below its first reading",
    description:
      "Forty-six of 47 countries end above where they started. Japan peaked at 1.077 trillion USD in 2022 and ends at 0.958 in 2024.",
    h1: "Where have imports fallen from their peak, and which country is actually lower than it started?",
    shortAnswer:
      "Sri Lanka is the only country below its first reading: 0.0268 trillion USD in 2018 to 0.025 in 2025, down 7.09 percent. Sorted by distance from peak, Japan leads: 1.077 in 2022 falls to 0.958 in 2024, a drop of 0.119, still 15.48 percent above 2017. Korea is 0.055 below its 2022 peak and Bangladesh 0.019 below. The United States ends highest at 4.114, Uganda and Tanzania lowest at 0.018.",
    tableCaption:
      "Imports of goods and services in trillions of current US dollars, sorted by distance below each country's peak.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The one real fall",
        paragraphs: [
          "Sri Lanka starts at 0.0268, peaks at 0.027 in its first year and ends at 0.025. The fall is 0.0019 trillion USD, or 7.09 percent, the only negative first-to-latest change in the set."
        ]
      },
      {
        heading: "Peaks cluster in 2022",
        paragraphs: [
          "Ten countries in this table peak in 2022 and end below that peak, including Japan, Korea, Bangladesh, Pakistan, Chile, Belgium, Finland, Italy, Colombia and South Africa. None of them ends below its first reading.",
          "Japan's 0.119 fall from peak is the largest, followed by Korea's 0.055. Yet Japan's first-to-latest change is +0.1285, because its first year is 2017."
        ]
      },
      {
        heading: "Current dollars and uneven windows",
        paragraphs: [
          "India's window is only 2022 to 2025, four points, while Japan and Ghana run from 2017. The same percentage over a shorter window means something different.",
          "Values are current US dollars, so prices and exchange rates are inside every total. Imports are not a measure of welfare or of domestic production."
        ]
      }
    ],
    caveats: [
      "Windows differ: India runs 2022 to 2025, Japan and Ghana 2017 to 2024, and the rest 2018 to 2025.",
      "Values are trillions of current US dollars, not adjusted for inflation.",
      "Forty-six countries end higher and Sri Lanka ends lower; this table starts with falls from peak, not from the first year.",
      "Prices, exchange rates and volumes are not separated in the dollar total.",
      "A 2022 peak appears for many countries, but the series gives no reason for it.",
      "Relative change is unstable at small bases: Uganda's 150.7 percent is 0.0107 trillion USD.",
      "The 47 countries are a sample of importers, not every country."
    ],
    definitions: [
      { term: "Imports of goods and services", meaning: "Goods and services bought from abroad, valued in current US dollars." },
      { term: "Peak", meaning: "The highest reading in a country's window. Japan's is 2022 and Sri Lanka's is 2018." },
      { term: "Distance below peak", meaning: "Peak minus latest. Japan's is 0.119 even though its latest is above its first reading." }
    ],
    cannotAnswer: [
      "Whether the volume of imports changed, since prices and exchange rates are inside the total.",
      "What caused the 2022 peaks.",
      "How imports split across goods, services and trading partners."
    ],
    wouldChange: [
      "A volume or constant-price series.",
      "Imports broken down by product and partner.",
      "Imports as a share of GDP."
    ],
  },
  {
    slug: "household-consumption-per-capita-who-moved-fastest",
    eyebrow: "Household consumption per capita · 26 countries",
    title: "Household consumption per person: China rose 45.94 percent, the UK fell 2.58",
    description:
      "China added 1,688.678 USD. Ireland added the most in absolute terms, 2,244.433, while only the UK, Finland and Austria ended lower.",
    h1: "Who added the most household consumption per person, and who lost ground?",
    shortAnswer:
      "China leads in relative terms: 3,675.78 to 5,364.457 USD, a gain of 1,688.678, or 45.94 percent. Ghana follows at 36.61 percent and India at 35.27. Ireland added the most in absolute terms, 2,244.433, to 24,485.607. Only three countries end lower: the United Kingdom, down 785.246 to 29,689.124, Finland down 490.689 to 23,216.229, and Austria down 10.263 to 23,439.9.",
    tableCaption:
      "Household consumption per person in USD, sorted by relative change. Windows differ: Japan and Ghana end in 2024.",
    sortLabel: "Sorted by relative change over each country's window, highest first.",
    sections: [
      {
        heading: "Percentage and absolute gains disagree",
        paragraphs: [
          "China's 45.94 percent is a gain of 1,688.678 USD, while Ireland's 10.09 percent is 2,244.433 USD. Denmark drops 1,148.053 from its 2021 peak of 28,484.311 and still ends 0.74 percent above 2018.",
          "Switzerland ends highest at 46,013.003 and Bangladesh lowest at 1,391.775, a spread that no single year of change closes. The median is 19,965.427."
        ]
      },
      {
        heading: "The three falls",
        paragraphs: [
          "The United Kingdom peaked at 30,661.206 in 2019 and ends at 29,689.124, a drop of 972.082 from peak. Finland peaked at 23,778.466 in 2019 and Austria at 23,586.796 in 2022.",
          "Each still has a 2020 trough well below its latest: the UK at 26,658.008, Finland at 22,931.092, Austria at 21,635.354. The latest reading is a partial recovery, not the lowest point."
        ]
      },
      {
        heading: "What the dollar figure is",
        paragraphs: [
          "It is household and nonprofit spending per person in constant 2015 US dollars. It removes inflation over time but not price differences between countries, so it is not a purchasing-power comparison.",
          "It is an average, not a median household, and it covers spending rather than income or wealth. Japan and Ghana end in 2024 while the other rows end in 2025."
        ]
      }
    ],
    caveats: [
      "Japan and Ghana run from 2017 to 2024; every other row runs from 2018 to 2025.",
      "The USD values hold 2015 prices but not purchasing power across countries.",
      "Twenty-three countries end higher and three lower; the ranking starts with the largest relative rise.",
      "A per-person average hides how spending is distributed across households.",
      "Government spending and investment are outside this measure, which is households and nonprofits.",
      "A large fall from peak can still be a rise over the window: Denmark is 1,148.053 below its 2021 peak and 0.74 percent above 2018.",
      "The 26 countries are a sample, and the median of 19,965.427 describes this sample."
    ],
    definitions: [
      { term: "Household consumption per capita", meaning: "Spending by households and nonprofits on goods and services, divided by the population and held at constant prices." },
      { term: "Constant US dollars", meaning: "Values held at a fixed 2015 price level. Inflation over time is removed; exchange-rate differences are not." },
      { term: "Relative change", meaning: "The change divided by the first reading. China's 1,688.678 USD is 45.94 percent of 3,675.78." }
    ],
    cannotAnswer: [
      "Whether a typical household is better off, since the figure is an average.",
      "What caused a country's consumption to rise or fall.",
      "How much of the spending went to goods rather than services."
    ],
    wouldChange: [
      "Consumption per person adjusted for purchasing power.",
      "Distributional data such as median household spending.",
      "A split between goods, services and durables."
    ],
  },
  {
    slug: "unemployment-who-moved-fastest",
    eyebrow: "Unemployment · 30 countries",
    title: "Unemployment: Finland rose 28.53 percent while Brazil fell 51.58",
    description:
      "Twelve countries ended higher and 18 lower. Finland's 9.461 percent is the highest latest rate, Japan's 2.451 the lowest.",
    h1: "Which unemployment rates moved fastest, and does the ranking separate rises from falls?",
    shortAnswer:
      "Ranked by relative change, Finland leads with a rise of 28.53 percent, from 7.361 to 9.461, the highest latest rate in the set. Kenya rose 27.19 percent and Canada 18.33. Brazil is last at -51.58 percent, from 12.329 to 5.97, and India at -44.86. Twelve countries rose and 18 fell, so the top of this ranking is a rise and the bottom a fall.",
    tableCaption:
      "Unemployment rate in percent, sorted by relative change. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by relative change from 2018 to 2025, highest first.",
    sections: [
      {
        heading: "The top of the ranking is a rise",
        paragraphs: [
          "Finland's latest reading is also its peak, 9.461 in 2025, up 2.1 points from 2018. Kenya rose 1.165 points to 5.449, below its 2021 peak of 5.693.",
          "Canada rose 1.07 points to 6.907, but it is 2.75 below its 2020 peak of 9.657. Chile is 1.96 below its 2020 peak of 10.934 and rose 1.351 points."
        ]
      },
      {
        heading: "The bottom is a fall from a high base",
        paragraphs: [
          "Brazil falls 6.359 points to 5.97 and is 7.727 below its 2020 peak of 13.697. Italy falls 4.147 to 6.391 and India 3.433 to 4.219.",
          "Colombia is a middle case: 11.43 percent lower than 2018, at 8.29, after a 2020 peak of 15.983. The distance from peak, 7.693, is larger than its 1.07 point fall since 2018."
        ]
      },
      {
        heading: "What the rate counts",
        paragraphs: [
          "It counts people in the labor force who are without work and available and looking. People who have stopped looking are outside it, so a falling rate can coexist with a smaller labor force.",
          "It says nothing about hours, wages or informality. Some of these series are modelled ILO estimates rather than surveys."
        ]
      }
    ],
    caveats: [
      "All 30 rows cover 2018 to 2025.",
      "Definitions and survey methods differ; some series are modelled estimates.",
      "Twelve countries rose and 18 fell, so the ranking by relative change puts rises first.",
      "The rate excludes people who are not looking for work.",
      "Distance from peak and change since 2018 differ, as Canada and Chile show.",
      "No cause is attributed to any change.",
      "National averages hide differences by age, sex and region."
    ],
    definitions: [
      { term: "Unemployment rate", meaning: "The share of the labor force without work that is available for and seeking it." },
      { term: "Relative change", meaning: "The change divided by the first reading, keeping its sign. A rise therefore sorts above any fall." },
      { term: "Peak", meaning: "The highest reading in a country's window. Finland's is its latest year, 2025." }
    ],
    cannotAnswer: [
      "Whether the people who found work found good work.",
      "How participation and hours changed alongside the rate.",
      "Why a country's rate rose or fell."
    ],
    wouldChange: [
      "Participation and employment-to-population data.",
      "Hours worked and wage data.",
      "A harmonized unemployment series."
    ],
  },
  {
    slug: "maternal-mortality-where-it-stalled",
    eyebrow: "Maternal mortality · 26 countries",
    title: "Maternal mortality: Colombia is 88 below its 2021 peak, and Germany is flat at 4",
    description:
      "The table sorts by distance below peak, so the largest improvements come first. Brazil is 61 below its peak yet 3 above its 2016 value.",
    h1: "Where has maternal mortality stopped falling?",
    shortAnswer:
      "Sorted by distance below peak, Colombia leads: 147 in 2021 to 59 in 2023, a fall of 88, though only 10 below its 2016 value of 69. Indonesia is 86 below its peak and Bangladesh 79. At the other end, Germany records 4 in both years with no fall from peak, and Finland ends at 8, one above 2016 and 1 below its 2020 peak. Brazil is 61 below its 2021 peak of 128 but ends at 67, three above 2016.",
    tableCaption:
      "Maternal mortality ratio per 100,000 live births, sorted by distance below each country's peak. All rows cover 2016 to 2023.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The top of the table is a recovery from 2021",
        paragraphs: [
          "Colombia, Indonesia, Bangladesh, India and Brazil all peaked in 2021, and their latest readings are 88, 86, 79, 75 and 61 below those peaks. The shared 2021 peak is a pattern in the data, not an explanation.",
          "A recovery from peak is not the same as a fall since 2016. Brazil ends 3 above its first reading, and Colombia's 59 is only 10 below its 69."
        ]
      },
      {
        heading: "Where the series has stalled",
        paragraphs: [
          "Germany is 4 in 2016 and 4 in 2023, with its peak also 4, so its distance is 0. Austria, Spain, Canada and Ireland are unchanged from first to latest, with distances of 1, 1, 5 and 3 from their peaks.",
          "Finland rises from 7 to 8 and Brazil from 64 to 67, the only two increases in the set."
        ]
      },
      {
        heading: "What a ratio per 100,000 births records",
        paragraphs: [
          "It is maternal deaths divided by live births, scaled to 100,000. A country with few births can move a long way on a handful of deaths, and the values here are whole numbers.",
          "It is a national estimate and says nothing about which women, regions or causes account for the deaths."
        ]
      }
    ],
    caveats: [
      "All 26 rows cover 2016 to 2023.",
      "Values are rounded whole numbers per 100,000 live births.",
      "Nineteen countries fell, two rose and five were flat; this table sorts by distance from peak, which puts recoveries first.",
      "A few deaths can move the ratio substantially at low values.",
      "Distance from peak is not the change since 2016: Brazil is 61 below its peak but 3 above its first reading.",
      "The series gives no cause for the 2021 peaks or for any change.",
      "A national average hides differences by region, income and cause."
    ],
    definitions: [
      { term: "Maternal mortality ratio", meaning: "The number of maternal deaths for every 100,000 live births, as estimated by the source." },
      { term: "Peak", meaning: "The highest reading in a country's window. For many countries it is 2021." },
      { term: "Distance below peak", meaning: "Peak minus latest. A large value means a large recovery from the peak, not necessarily a low ratio." }
    ],
    cannotAnswer: [
      "How many maternal deaths occurred, since the ratio hides the number of births.",
      "Why so many countries peaked in 2021.",
      "How the ratio differs by region or income within a country."
    ],
    wouldChange: [
      "Counts of maternal deaths and live births rather than a ratio.",
      "Subnational breakdowns.",
      "Cause-of-death data."
    ],
  },
  {
    slug: "gdp-per-capita-where-it-fell",
    eyebrow: "GDP per capita · 47 countries",
    title: "GDP per capita: Norway sits 18,527.938 dollars below its 2022 peak but still above 2018",
    description:
      "The table sorts by distance below peak, so Norway leads even though it gained 10.53 percent over the window. Nigeria, Japan and South Africa are the only countries that end below where they started.",
    h1: "Which countries fell furthest from their GDP per capita peak, and which are below where they started?",
    shortAnswer:
      "Norway is 18,527.938 US dollars below its 2022 peak of 113,122.131, yet its 2025 reading of 94,594.193 is 9,015.115 above 2018. Japan is 5,629.694 below its 2021 peak and ends 4,694.433 below its first reading, an 11.55 percent fall. Only three of 47 countries end below their first reading: Nigeria, down 40.51 percent to 1,224.254, Japan and South Africa. Turkiye rose 92.06 percent, the largest relative gain, and Ireland ends highest at 131,592.462.",
    tableCaption:
      "GDP per capita in current US dollars, sorted by distance below each country's peak. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Distance from peak is not a decline",
        paragraphs: [
          "Norway's peak, 113,122.131 in 2022, is 18,527.938 above its 2025 reading, the largest gap in the set. Its 2018 starting point was 85,579.078, so the latest level is still higher than the first.",
          "Japan is the opposite case: its peak of 41,580.739 came in 2021, and its 2025 reading of 35,951.045 is below both the peak and the 2018 value of 40,645.478."
        ]
      },
      {
        heading: "The three countries below their first reading",
        paragraphs: [
          "Nigeria rose from 2,057.879 in 2018 to a 2019 peak of 3,189.813, then fell to 1,224.254 in 2025, with a trough of 1,084.16 in 2024. Its 40.51 percent fall is the largest relative decline.",
          "Japan fell 11.55 percent and South Africa 4.58 percent, from 6,914.178 to 6,597.715. South Africa's peak is its first year. The other 44 countries end higher, but that does not put them all above their peak: Saudi Arabia is 3,973.572 below its 2022 high while ending 17.63 percent above 2018."
        ]
      },
      {
        heading: "What current-dollar GDP per capita cannot show",
        paragraphs: [
          "The figures are in current US dollars, so they mix output with prices and exchange rates. A country can rise because its currency strengthened or its inflation ran high, not only because it produced more per person.",
          "The measure is also an average. It says nothing about distribution, unpaid work or the different prices people face, and this set holds 47 countries with notes rather than the world."
        ]
      }
    ],
    caveats: [
      "All 47 rows cover 2018 to 2025, so the window is the same for every country.",
      "Values are current US dollars, not adjusted for inflation or purchasing power.",
      "The sort is by distance below peak, so Norway leads the table while ending 10.53 percent above its first reading.",
      "Peaks fall in different years, from 2018 for South Africa to 2025 for the countries still at their high.",
      "A peak can reflect one year's exchange rate or price move rather than a lasting level.",
      "The series gives no cause for any rise or fall.",
      "GDP per capita is an average and hides distribution; these are the 47 countries with notes, not the world."
    ],
    definitions: [
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, here in current US dollars." },
      { term: "Peak", meaning: "The highest reading in a country's window, not a national record." },
      { term: "Distance below peak", meaning: "Peak minus latest reading. It differs from the change since the first year." }
    ],
    cannotAnswer: [
      "Whether living standards improved, since the figure ignores distribution and the prices people face.",
      "What caused a country's rise or fall.",
      "How the ranking would change under purchasing power parity or constant prices."
    ],
    wouldChange: [
      "A purchasing-power-parity series.",
      "GDP in constant prices.",
      "Distributional data such as median income."
    ]
  },
  {
    slug: "household-consumption-where-it-fell",
    eyebrow: "Household consumption · 47 countries",
    title: "Household consumption: Japan is 0.584 trillion dollars below its 2019 peak",
    description:
      "Japan is the only large fall: 2.224 trillion US dollars in 2024 against a 2019 high of 2.807. Egypt is second by distance from peak, a gap of 0.039, despite rising 59.57 percent.",
    h1: "Where did household consumption fall, and how much of the table is a peak effect?",
    shortAnswer:
      "Japan is furthest below its peak: 2.224 trillion US dollars in 2024 against 2.807 in 2019, a drop of 0.584, and it is the only large fall here. Only Japan and Korea, Rep. end below their first reading, down 17.71 and 0.24 percent. The other 45 countries rose, led by Turkiye at 107.11 percent, from 0.422 to 0.874. The United States ends highest at 19.896 and Uganda lowest at 0.04.",
    tableCaption:
      "Household consumption expenditure in trillion US dollars, sorted by distance below each country's peak. Windows end in 2024 or 2025.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Japan is the only large drop",
        paragraphs: [
          "Japan's series runs from 2.702 in 2017 to 2.224 in 2024, with its high of 2.807 in 2019. The drop from peak is 0.584 trillion, far larger than any other.",
          "Egypt is next at 0.039, from a 2022 peak of 0.38 to 0.341 in 2025. That is a small gap in a series that rose 59.57 percent from 0.214, so the ranking mixes a genuine fall with a rounding-sized peak effect."
        ]
      },
      {
        heading: "Almost every country rose",
        paragraphs: [
          "Forty-five of 47 end above their first reading. Turkiye more than doubled, from 0.422 to 0.874, and Poland rose 70.81 percent to 0.6. The United States added 6.605 trillion, the largest absolute gain, to 19.896.",
          "Korea, Rep. is the second exception, from 0.901 to 0.899, a change of -0.24 percent. Its peak was 0.921 in 2023."
        ]
      },
      {
        heading: "What a national total hides",
        paragraphs: [
          "This is total household consumption, not per person. A country with a larger population will usually have a larger total, so the ranking says more about size than about living standards.",
          "Values are in current US dollars and are not adjusted for prices or purchasing power. The series also covers households and the nonprofits that serve them, not government or business spending."
        ]
      }
    ],
    caveats: [
      "Windows differ: Japan, China, Ghana and the United States start in 2017, the rest in 2018; latest years are 2024 or 2025.",
      "Values are current US dollars, rounded, in trillions.",
      "The total is not per person, so population size drives much of the spread.",
      "Distance from peak can be tiny: Mexico's 0.007 is within rounding.",
      "Only Japan and Korea, Rep. end below their first reading.",
      "The series gives no cause for any change.",
      "These 47 countries are a sample, not the world."
    ],
    definitions: [
      { term: "Household consumption expenditure", meaning: "Spending by households and the nonprofits serving them on goods and services." },
      { term: "Peak", meaning: "The highest reading in a country's window." },
      { term: "Current US dollars", meaning: "Values converted at market exchange rates with no adjustment for inflation." }
    ],
    cannotAnswer: [
      "Whether households were better off, since the total is not per person or adjusted for prices.",
      "What drove Japan's fall or any other move.",
      "How spending is distributed among households."
    ],
    wouldChange: [
      "Per-capita and purchasing-power-parity figures.",
      "A price index to separate volumes from prices.",
      "Household survey data on distribution and family size."
    ]
  },
  {
    slug: "health-spending-where-it-fell",
    eyebrow: "Health spending · 27 countries",
    title: "Health spending: Canada is 1.708 points of GDP below its 2020 peak",
    description:
      "Canada ends at 11.31 percent of GDP against a 2020 high of 13.017. Ten of 27 countries are below their first reading, led by Ghana at -13.08 percent.",
    h1: "Which countries are furthest below their peak health spending, and which kept climbing?",
    shortAnswer:
      "Canada is furthest below its peak: 11.31 percent of GDP in 2024 against 13.017 in 2020, a drop of 1.708 points, though it is still 3.53 percent above 2017. Japan is 1.583 below its 2022 peak and Spain 1.574 below its 2020 peak. Ten of 27 countries end below their first reading, led by Ghana at -13.08 percent. Korea, Rep. rose 27.63 percent, the largest relative gain, and Morocco 19.09. Germany ends highest at 12.267 and Bangladesh lowest at 2.17, with a median of 9.221.",
    tableCaption:
      "Current health expenditure as a share of GDP, sorted by distance below each country's peak. First readings are 2016 or 2017.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The peaks are mostly 2020 and 2021 readings",
        paragraphs: [
          "Canada peaked at 13.017 in 2020 and ends at 11.31 in 2024. Japan peaked at 12.323 in 2022 and Spain at 10.795 in 2020.",
          "A peak year can be a denominator effect: the share is spending divided by GDP, so a fall can come from a larger GDP rather than a smaller health bill."
        ]
      },
      {
        heading: "Ten countries end below their first reading",
        paragraphs: [
          "Ghana fell 13.08 percent, from 3.39 in 2016 to 2.947 in 2023, and Denmark 7.18 percent, from 10.114 to 9.388. Italy fell 2.83 percent to 8.444.",
          "Morocco is at its peak, 6.064 in 2023, up 19.09 percent from 5.092. Korea, Rep. rose 27.63 percent, the largest relative gain, from 6.798 to 8.677."
        ]
      },
      {
        heading: "A share of GDP is not a budget",
        paragraphs: [
          "Germany's 12.267 percent and Bangladesh's 2.17 percent are shares of very different economies. The ratio says nothing about spending per person, prices or what care is bought.",
          "Public and private money are combined, and no outcome is recorded. A higher share is not evidence of better or worse care."
        ]
      }
    ],
    caveats: [
      "First readings are 2016 or 2017; latest readings are 2023 or 2024.",
      "Values are rounded national shares of GDP.",
      "GDP is the denominator, so a shrinking economy can raise the share without more spending.",
      "Public and private spending are combined.",
      "Many countries peaked in 2020 or 2021, so their peak is not a current level.",
      "The series gives no cause for any change.",
      "A national average hides coverage and who pays for care."
    ],
    definitions: [
      { term: "Current health expenditure", meaning: "All spending on health, from any source, expressed as a share of gross domestic product." },
      { term: "Share of GDP", meaning: "The ratio of the health bill to the whole economy, so the size of GDP shapes it." },
      { term: "Peak", meaning: "The highest reading in a country's window, not a national record." }
    ],
    cannotAnswer: [
      "Whether more spending produces better health outcomes.",
      "How much of the spending is public and how much private.",
      "Why a country's share rose or fell."
    ],
    wouldChange: [
      "Health spending per person in constant dollars.",
      "A split between public and private financing.",
      "Outcome data such as maternal mortality or life expectancy read alongside it."
    ]
  },
  {
    slug: "hospital-beds-where-it-fell",
    eyebrow: "Hospital beds · 26 countries",
    title: "Hospital beds: Finland is 1.67 per 1,000 people below its 2015 level",
    description:
      "Finland ends at 2.61 beds per 1,000 people against 4.28 in 2015. Ghana's much longer window, 1985 to 2015, records the largest relative fall, 55.97 percent.",
    h1: "Where have hospital beds per person fallen furthest, and over which windows?",
    shortAnswer:
      "Finland is furthest below its peak: 2.61 beds per 1,000 people in 2022 against 4.28 in 2015, a drop of 1.67 and a 39.02 percent fall. Argentina is 1.63 below its 2017 peak of 4.99 and Ghana 0.877 below its 1985 reading, down 55.97 percent to 0.69 in 2015, the lowest latest value. Sixteen of 26 countries end lower than they started; Korea, Rep. ends highest at 12.81 after gaining 1.19. The median is 3.06.",
    tableCaption:
      "Hospital beds per 1,000 people, sorted by distance below each country's peak. Ghana's row starts in 1985, most others in 2015 or 2016.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Finland and Argentina lead for different reasons",
        paragraphs: [
          "Finland's peak is its first reading, 4.28 in 2015, so its 2.61 is a fall across the whole window. Argentina starts at 4.95, peaks at 4.99 in 2017 and ends at 3.36 in 2022, a 32.12 percent fall.",
          "Both end far below their high, but Argentina's high came after its first year."
        ]
      },
      {
        heading: "Ghana's window is three decades long",
        paragraphs: [
          "Ghana runs from 1.567 in 1985 to 0.69 in 2015, with a trough of 0.68 in 2011. That is a 55.97 percent fall, the largest relative drop, but it covers a very different period from Finland's 2015 to 2022.",
          "Korea, Rep. is the other extreme: 11.62 in 2015 to 12.81 in 2022, a 10.24 percent rise and the highest latest value."
        ]
      },
      {
        heading: "A bed is capacity, not care",
        paragraphs: [
          "The count says nothing about occupancy, staffing, equipment or who can reach a hospital. A country can have fewer beds and more day surgery, or more beds and worse access.",
          "The series also does not say why any count changed."
        ]
      }
    ],
    caveats: [
      "Windows differ widely: Ghana runs 1985 to 2015 and Australia 2009 to 2016; all but those two and Colombia end between 2021 and 2023.",
      "Values are rounded beds per 1,000 people.",
      "A bed count says nothing about staffing, equipment or use.",
      "Sixteen of 26 countries end below their first reading.",
      "Distance from peak mixes countries with very different window lengths.",
      "No cause is given for any change.",
      "These 26 countries are a sample, not every health system."
    ],
    definitions: [
      { term: "Hospital beds", meaning: "Inpatient beds available in hospitals per 1,000 people, as reported by the source." },
      { term: "Peak", meaning: "The highest reading in a country's window. For Finland it is the first year." },
      { term: "Per 1,000 people", meaning: "The count divided by population and scaled to 1,000 residents." }
    ],
    cannotAnswer: [
      "Whether care is available, staffed or affordable.",
      "How full the beds are or who occupies them.",
      "Why a country's count rose or fell."
    ],
    wouldChange: [
      "Occupancy and staffing data.",
      "Day-surgery and outpatient volumes.",
      "A harmonised window across countries."
    ]
  },
  {
    slug: "household-consumption-per-capita-where-it-fell",
    eyebrow: "Household consumption per capita · 26 countries",
    title: "Household consumption per person: Denmark is 1,148 dollars below its 2021 peak",
    description:
      "Denmark ends at 27,336.259 US dollars per person, above its 2018 start but below its 2021 high. Only the United Kingdom, Finland and Austria end below their first reading.",
    h1: "Who is furthest below their consumption peak, and who is actually below the starting level?",
    shortAnswer:
      "Denmark is 1,148.053 US dollars below its 2021 peak of 28,484.311, yet its 2025 reading of 27,336.259 is 0.74 percent above 2018. The United Kingdom is 972.082 below its 2019 peak and 2.58 percent below its first reading, and Finland is 562.237 below its 2019 peak. Only these three end lower than they started; the other 23 rose, led by China at 45.94 percent. Switzerland ends highest at 46,013.003 and Bangladesh lowest at 1,391.775, with a median of 19,965.427.",
    tableCaption:
      "Household consumption per person in current US dollars, sorted by distance below each country's peak.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Peak and start disagree",
        paragraphs: [
          "Denmark's latest is above its first but 1,148.053 below its 2021 high. The United Kingdom is below both: 30,474.371 in 2018, a 2019 peak of 30,661.206, and 29,689.124 in 2025.",
          "Austria is essentially flat, from 23,450.163 to 23,439.9, a change of -0.04 percent, yet it sits 146.896 below its 2022 peak."
        ]
      },
      {
        heading: "Most countries rose",
        paragraphs: [
          "China gained 45.94 percent, from 3,675.78 to 5,364.457, Ghana 36.61 and Bangladesh 34.43, from 1,035.304 to 1,391.775. The last is still the lowest latest value.",
          "Switzerland is highest at 46,013.003 and Bangladesh lowest at 1,391.775, with a median of 19,965.427."
        ]
      },
      {
        heading: "Current dollars per person",
        paragraphs: [
          "The series divides consumption by population, which removes country size but not prices. Current US dollars mix volume with inflation and exchange rates.",
          "It is still an average. Household size, distribution and what is provided publicly all differ, and none of that is in this number."
        ]
      }
    ],
    caveats: [
      "Windows differ slightly: Japan starts in 2017 and the rest in 2018; latest years are 2024 or 2025.",
      "Values are current US dollars per person, not adjusted for inflation or purchasing power.",
      "A peak can be a single year's price or exchange-rate move.",
      "Only the United Kingdom, Finland and Austria end below their first reading.",
      "A national average hides household size and distribution.",
      "No cause is given for any change.",
      "These 26 countries are a sample, not the world."
    ],
    definitions: [
      { term: "Household consumption per capita", meaning: "Household consumption expenditure divided by population, in current US dollars." },
      { term: "Peak", meaning: "The highest reading in a country's window." },
      { term: "Current US dollars", meaning: "Values at market exchange rates with no price adjustment." }
    ],
    cannotAnswer: [
      "Whether households were better off, since prices and distribution are outside the figure.",
      "What drove a country's peak or fall.",
      "How consumption differs within a country."
    ],
    wouldChange: [
      "A purchasing-power-parity series in constant prices.",
      "Median income and household-size data.",
      "A distribution of consumption across households."
    ]
  },
  {
    slug: "electricity-use-where-it-fell",
    eyebrow: "Electric power use · 25 countries",
    title: "Electric power use: Canada is 914.909 kWh per person below its 2018 level",
    description:
      "Canada ends at 14,654.64 kWh per person. Nine of 25 countries end lower than they started, while Indonesia rose 69.1 percent and China added 2,466.694 kWh.",
    h1: "Where has electricity use per person fallen, and where is it still rising?",
    shortAnswer:
      "Canada is furthest below its peak: 14,654.64 kWh per person in 2025 against 15,569.55 in 2018, a drop of 914.909 and 5.88 percent. Belgium fell 785.163 and Germany 755.761, or 11.09 percent, the largest relative fall. Nine of 25 countries end lower than they started; the other 16 rose, led by Indonesia at 69.1 percent, and China added 2,466.694. Finland ends highest at 15,056.932 and Kenya lowest at 195.294, with a median of 5,336.607.",
    tableCaption:
      "Electric power consumption in kWh per person, sorted by distance below each country's peak. First years are 2017 or 2018.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The nine falls",
        paragraphs: [
          "Germany's 6,815.821 in 2018 is also its peak, and it ends at 6,060.06 in 2025. Canada's low came in 2024 at 14,260.126 before a small rise to 14,654.64.",
          "Finland is second highest overall at 15,056.932 and still fell 748.454 from 15,805.386."
        ]
      },
      {
        heading: "Rising from low levels",
        paragraphs: [
          "Indonesia rose 69.1 percent, from 952.77 to 1,611.123, and China added 2,466.694, from 4,571.042 to 7,037.737. India rose 33.18 percent to 1,222.832.",
          "Those rises are large in percentage terms but leave the three far below Finland's level."
        ]
      },
      {
        heading: "What kWh per person averages",
        paragraphs: [
          "It divides total consumption by population, so it includes households, industry, offices and grid losses. It is not a measure of access or reliability.",
          "Two countries with the same number can have very different shares of people connected and very different economies."
        ]
      }
    ],
    caveats: [
      "First years are 2017 or 2018; latest years are 2024 or 2025.",
      "Values are rounded kWh per person.",
      "Per-capita consumption hides industry, households and grid losses.",
      "Nine of 25 countries end below their first reading.",
      "Consumption is not access, reliability or price.",
      "No cause is given for any change.",
      "These 25 countries are a sample of grids."
    ],
    definitions: [
      { term: "Electric power consumption per capita", meaning: "Total electricity consumed divided by population, in kilowatt-hours." },
      { term: "Peak", meaning: "The highest reading in a country's window; for several countries it is the first year." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "How much power goes to industry rather than households.",
      "Whether everyone has access or reliable supply.",
      "Why consumption rose or fell."
    ],
    wouldChange: [
      "A sector split of consumption.",
      "Access, outage and price data.",
      "Population revisions."
    ]
  },
  {
    slug: "energy-use-where-it-fell",
    eyebrow: "Energy use · 25 countries",
    title: "Energy use per person: Canada shed 1,069 kg of oil equivalent",
    description:
      "Canada ends at 7,119.377 kg of oil equivalent per person against 8,188.39 in 2017. Germany fell 23.62 percent, the largest relative fall, while Indonesia rose 34.05 percent.",
    h1: "Where is energy use per person falling fastest, and where is it still climbing?",
    shortAnswer:
      "Canada is furthest below its peak: 7,119.377 kg of oil equivalent per person in 2024 against 8,188.39 in 2017, a drop of 1,069.013 and 13.06 percent. Germany fell 888.813, or 23.62 percent, the largest relative fall, and Belgium 787.01. Eighteen of 25 countries end lower than they started; Indonesia rose 34.05 percent, China 32.98 and India 20.09. Bangladesh ends lowest at 288.333 and Canada highest, with a median of 2,442.937.",
    tableCaption:
      "Energy use per person in kg of oil equivalent, sorted by distance below each country's peak. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "Falling almost everywhere",
        paragraphs: [
          "Eighteen of 25 end lower. Canada keeps the highest level, 7,119.377, despite losing 1,069.013. Germany falls from 3,763.196 to 2,874.383, and the United Kingdom 21.2 percent to 2,095.412.",
          "For Canada and Germany the first year is also the peak, so the latest reading is their lowest in the window."
        ]
      },
      {
        heading: "The seven risers",
        paragraphs: [
          "Indonesia rose 34.05 percent, from 760.78 to 1,019.844, China 32.98, from 2,215.895 to 2,946.807, and India 20.09, from 646.623 to 776.537.",
          "Brazil, Ghana and Bangladesh also rose, while their latest levels stay below Canada's. Bangladesh's 288.333 is the lowest here."
        ]
      },
      {
        heading: "What kilograms of oil equivalent aggregate",
        paragraphs: [
          "The unit converts different fuels to a common energy scale. It says nothing about the mix, the price or the emissions.",
          "It is also an average per person and hides industry, transport and households."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "Values are rounded kg of oil equivalent per person.",
      "The unit aggregates fuels and shows no mix.",
      "Per-capita averages hide industry, transport and households.",
      "Eighteen of 25 countries end lower.",
      "No cause is given for any change.",
      "These 25 countries are a sample."
    ],
    definitions: [
      { term: "Energy use per capita", meaning: "Primary energy use divided by population, in kilograms of oil equivalent." },
      { term: "Kg of oil equivalent", meaning: "A shared energy yardstick: each fuel is expressed as the energy contained in a kilogram of oil." },
      { term: "Relative change", meaning: "The change divided by the first reading, in percent." }
    ],
    cannotAnswer: [
      "What fuels make up the total.",
      "Whether the energy is clean or affordable.",
      "Why a country's use rose or fell."
    ],
    wouldChange: [
      "A fuel mix breakdown.",
      "Sector-level consumption.",
      "Prices and efficiency data."
    ]
  },
  {
    slug: "electricity-access-where-it-fell",
    eyebrow: "Electricity access · 25 countries",
    title: "Electricity access: Argentina is 1.6 points below its 100 percent reading",
    description:
      "Argentina reported 100 every year to 2023 and 98.4 in 2024. Eighteen countries are unchanged at both ends, most at 100, and Ghana's 91.9 is still the lowest.",
    h1: "Where has electricity access slipped, and where is 100 percent only a ceiling?",
    shortAnswer:
      "Argentina is furthest below its peak: 98.4 percent in 2024 against 100 in 2017, a drop of 1.6 points. Colombia is 1.1 below its 2021 reading of 100 and Chile 1 below its 2018 reading. Only Argentina and Chile end lower than they started; 18 of 25 are flat and five rose, led by Ghana at 12.9 points to 91.9, still the lowest latest value. Bangladesh rose 11.5 points to 99.5 and India 8.1 to 99.9.",
    tableCaption:
      "Electricity access in percent, sorted by distance below each country's peak. All rows cover 2017 to 2024.",
    sortLabel: "Sorted by distance below peak, largest first.",
    showPeak: true,
    sections: [
      {
        heading: "The two real falls",
        paragraphs: [
          "Argentina reported 100 every year from 2017 to 2023 and 98.4 in 2024. Chile reported 100 from 2018 to 2023 and 99 in 2024.",
          "Brazil is 0.2 below its 2022 peak of 100 but flat from first to latest at 99.8, and Indonesia is 0.1 below its 2022 peak while rising 1.83 percent."
        ]
      },
      {
        heading: "The countries below 100",
        paragraphs: [
          "Ghana is lowest at 91.9, up from 79, followed by Argentina at 98.4, Colombia at 98.9 and Chile at 99. A country can be below the ceiling while rising, or at it while wobbling.",
          "Eighteen countries report the same value at both ends, most of them 100."
        ]
      },
      {
        heading: "Access is not reliability",
        paragraphs: [
          "The measure counts access to a source of electricity, not hours of supply, voltage or cost. A reported 100 is usually a rounded value and does not prove every household is connected.",
          "The series is a modelled estimate, and it says nothing about how much power anyone uses."
        ]
      }
    ],
    caveats: [
      "All rows cover 2017 to 2024.",
      "Values are rounded shares of the population with access.",
      "A reported 100 is a ceiling, not proof of universal reliable supply.",
      "Access means a source, not hours, quality or affordability.",
      "Only Argentina and Chile end below their first reading.",
      "No cause is given for any change.",
      "A national average hides who lacks access."
    ],
    definitions: [
      { term: "Electricity access", meaning: "The modelled proportion of people who can use electricity, as the source estimates it." },
      { term: "Rounded ceiling", meaning: "A reading of 100 may be a rounded value just below it, and it does not prove that every home is connected." },
      { term: "Peak", meaning: "The highest reading in a country's window." }
    ],
    cannotAnswer: [
      "Whether the supply is reliable or affordable.",
      "Who inside a country lacks access.",
      "How much electricity each household uses."
    ],
    wouldChange: [
      "Outage and hours-of-supply data.",
      "Household survey data on cost and quality.",
      "Consumption per person read alongside access."
    ]
  },
  {
    slug: "urban-share-where-it-recovered",
    eyebrow: "Urban population share · 25 countries",
    title: "Urban share: Bangladesh rose 8.92 percent, Switzerland added 6.435 points",
    description:
      "Twenty-four of 25 countries became more urban between 2018 and 2025. Israel is the only exception, ending 0.067 points below its 2018 share after a 2022 dip.",
    h1: "Which countries became more urban fastest, and where did the share actually fall?",
    shortAnswer:
      "Bangladesh had the fastest relative rise, 8.92 percent, from 30.518 to 33.24 percent urban, though Switzerland added the most points, 6.435, to 85.727. China rose 7.87 percent and Indonesia 7.8. Twenty-four of 25 countries became more urban; Israel is the only one below its 2018 share, 91.646 to 91.578, after falling to 91.498 in 2022 and recovering part of the way. Argentina remains highest at 92.352 and Bangladesh lowest, with a median of 80.515.",
    tableCaption:
      "Urban population as a share of total population in 2025, sorted by relative change from 2018. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by relative change from first to latest reading, highest first.",
    sections: [
      {
        heading: "Relative and point changes disagree",
        paragraphs: [
          "Bangladesh's 8.92 percent is 2.722 points, from 30.518 to 33.24. Switzerland's 8.12 percent is 6.435 points, from 79.292 to 85.727, far more in point terms.",
          "China added 4.843 points and Indonesia 4.297. Argentina is highest at 92.352 but moved only 0.5839 points, 0.64 percent."
        ]
      },
      {
        heading: "The one exception, and what recovered means",
        paragraphs: [
          "Israel fell from 91.646 in 2018 to 91.498 in 2022, then rose to 91.578 in 2025. That is a recovery from the trough, but not back to the 2018 level.",
          "Every other row ends at its highest reading in the window, so for them the question is growth, not recovery."
        ]
      },
      {
        heading: "What the share means",
        paragraphs: [
          "Urban is a national classification, not a fixed physical measure. A settlement counted as urban in one country may be rural in another, so levels are not strictly comparable.",
          "The share also says nothing about housing, services or congestion inside cities."
        ]
      }
    ],
    caveats: [
      "All 25 rows cover 2018 to 2025.",
      "Values are rounded national estimates.",
      "Each country defines urban by its own criteria.",
      "A share can rise from urban growth or rural decline; the series does not separate them.",
      "Only Israel ends below its first reading, and only by 0.067 points.",
      "No cause is given for any change.",
      "A national share hides the size and distribution of cities."
    ],
    definitions: [
      { term: "Urban population share", meaning: "The proportion of residents in places that the country itself counts as urban." },
      { term: "Percentage points", meaning: "The arithmetic gap between two percentages: 79.292 to 85.727 is 6.435 points, or 8.12 percent." },
      { term: "Peak", meaning: "The highest reading in a country's window. For Israel it is 2018, not the latest year." }
    ],
    cannotAnswer: [
      "Whether city residents have better services or housing.",
      "What drove a country's share up or down.",
      "How large or how dense its cities are."
    ],
    wouldChange: [
      "A harmonized definition of urban across countries.",
      "City-level population data rather than one national share.",
      "Migration and natural increase separated."
    ]
  },
  {
    slug: "aging-where-it-accelerated",
    eyebrow: "Population aged 65+ · 25 countries",
    title: "Aging: Korea added 5.876 points to its 65-plus share, Japan 1.649 from a higher base",
    description:
      "Korea rose from 14.454 to 20.33 percent of the population aged 65 and over. All 25 countries rose; Japan has the largest share at 29.994 but the slowest relative rise, 5.82 percent.",
    h1: "Which countries are adding older residents fastest, and which already have the oldest populations?",
    shortAnswer:
      "Korea, Rep. had the fastest relative rise, 40.65 percent, from 14.454 to 20.33 percent of the population aged 65 and over. China followed at 29.48 percent, Colombia 28.9 and Brazil 28.59. Every one of the 25 countries rose. Japan has the largest share, 29.994 percent, but the slowest relative rise, 5.82 percent, and Italy is second at 25.098. Kenya has the smallest share, 3.021, and the median is 18.093.",
    tableCaption:
      "Share of the population aged 65 and over in 2025, sorted by relative change from 2018. All rows cover 2018 to 2025.",
    sortLabel: "Sorted by relative change from 2018 to 2025, highest first.",
    sections: [
      {
        heading: "A small base moves fast",
        paragraphs: [
          "Korea, Rep. added 5.876 points, from 14.454 to 20.33, the largest point gain as well as the largest percentage gain. China added 3.395 and Canada 3.131.",
          "Colombia's 28.9 percent comes from a smaller base, 7.913 to 10.2, than Brazil's 28.59 percent, 8.928 to 11.48."
        ]
      },
      {
        heading: "Level and speed disagree",
        paragraphs: [
          "Japan is highest at 29.994 and grew 5.82 percent, the slowest. Italy is second at 25.098 and rose 10.05 percent. Kenya is lowest at 3.021 yet rose 14.27 percent.",
          "Korea, Rep. at 20.33 now sits above the median of 18.093 despite starting below it at 14.454."
        ]
      },
      {
        heading: "What a 65-plus share records",
        paragraphs: [
          "It is a stock: the share of the population above a fixed age. It does not show dependency, health or labour force status, and a rise can come from more older people or fewer younger ones.",
          "The cutoff is also a choice. A different age threshold would give different levels and a different ranking."
        ]
      }
    ],
    caveats: [
      "All 25 rows cover 2018 to 2025.",
      "Values are rounded shares of total population.",
      "A rising share can come from more older people or fewer younger people; the series does not separate them.",
      "The 65-plus cutoff is one threshold; other cutoffs would rank countries differently.",
      "Relative change from a small base can look large.",
      "No cause is given for any change.",
      "A national average hides differences by region and sex."
    ],
    definitions: [
      { term: "Population aged 65 and above", meaning: "The share of the total population aged 65 or older, as reported by the source." },
      { term: "Percentage points", meaning: "The difference between two shares. Korea's 5.876 point gain is also a 40.65 percent relative rise." },
      { term: "Relative change", meaning: "The change divided by the first reading. It depends on the starting level." }
    ],
    cannotAnswer: [
      "Whether a pension or health system can support the share.",
      "What caused the rise in any country.",
      "How many healthy years an older person can expect."
    ],
    wouldChange: [
      "Old-age dependency ratios and labour force participation.",
      "Migration data, since emigration of younger people raises the share.",
      "Age bands beyond a single cutoff."
    ]
  },
  {
    slug: "life-expectancy-and-gdp-per-capita",
    eyebrow: "Life expectancy and GDP per capita · 46 joined countries",
    title: "Life expectancy and GDP per capita rise together overall, but the ranking has loud exceptions",
    description:
      "Switzerland pairs 84.407 years with USD 114,769.012 per person; Nigeria pairs 54.635 with USD 1,224.254. The United States sits at USD 90,026.516 yet only 78.89 years.",
    h1: "Do countries with higher GDP per capita also have higher life expectancy?",
    shortAnswer:
      "Broadly in this sample, but not as a ladder. Of the life-expectancy rows, 46 join to a GDP-per-capita row and two Indonesia rows are excluded. Switzerland is highest in life expectancy at 84.407 years with USD 114,769.012 per person, and Nigeria is lowest at 54.635 with USD 1,224.254. The United States, at USD 90,026.516, ends at 78.89 years, below Italy's 83.951 at USD 43,308.64. Two indicators moving together in one cross-section cannot establish a causal direction.",
    tableCaption:
      "Life expectancy at birth and GDP per capita, sorted by life expectancy. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by life expectancy, highest first.",
    sections: [
      {
        heading: "The ends of the table agree",
        paragraphs: [
          "The highest life expectancies come with high GDP per capita: Switzerland (84.407 years, USD 114,769.012), Sweden (84.063, USD 63,133.213), Italy (83.951, USD 43,308.64) and Spain (83.888, USD 38,627.247). The lowest, Nigeria (54.635, USD 1,224.254), Kenya (63.834, USD 2,362.861) and Ghana (65.695, USD 3,257.159), are also near the bottom of the GDP column.",
          "Uganda has the lowest GDP in the joined set, USD 1,206.304, and a life expectancy of 68.487, above Nigeria's. Even at the bottom, the two columns are not in the same order."
        ]
      },
      {
        heading: "The middle is not ordered",
        paragraphs: [
          "The United States records USD 90,026.516 per person and 78.89 years. China records USD 13,861.97 and 78.017 years, a similar lifespan at a fraction of the income. Sri Lanka records USD 5,002.079 and 77.672 years.",
          "Ireland has the highest GDP in the set, USD 131,592.462, but 83.01 years, below Switzerland's 84.407. Norway, at USD 94,594.193, ends at 83.161. A scatter of 46 points can show association, not a mechanism."
        ]
      },
      {
        heading: "Two averages on different clocks",
        paragraphs: [
          "Life expectancy is a period estimate for 2017 to 2024. GDP per capita is a current-dollar figure for 2018 to 2025, so the pair columns are one year later than the life-expectancy columns.",
          "Neither series measures the same people or the same year, and both are national averages that hide distribution and regional differences."
        ]
      }
    ],
    caveats: [
      "The two series cover different years: life expectancy 2017 to 2024, GDP per capita 2018 to 2025.",
      "Two Indonesia rows are excluded because no GDP-per-capita note joins them.",
      "GDP per capita is in current US dollars, not adjusted for inflation or purchasing power.",
      "Life expectancy is a period estimate, not the lifespan of anyone alive.",
      "No cause is attributed to either series, and two indicators cannot show which way a link runs.",
      "Both are national averages that hide distribution and regional differences.",
      "The 46 joined rows are the countries with notes, not every country."
    ],
    definitions: [
      { term: "Life expectancy at birth", meaning: "The years a newborn would live if that year's age-specific mortality rates stayed unchanged." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own first and latest year, which can differ from the main column's years." }
    ],
    cannotAnswer: [
      "Whether higher GDP per capita causes longer life, the reverse, or neither.",
      "Whether the same people experience the income and mortality averages.",
      "How the pattern would look with purchasing-power-adjusted income."
    ],
    wouldChange: [
      "GDP per capita at purchasing power parity.",
      "Age-specific mortality rather than one summary figure.",
      "Both series aligned to the same years."
    ]
  },
  {
    slug: "aging-and-fertility",
    eyebrow: "Older population and fertility · 23 joined countries",
    title: "Aging and fertility: older populations mostly pair with fewer births, but the two clocks are decades apart",
    description:
      "Japan is 29.994 percent older-population share with fertility 1.15; Ghana is 3.788 percent with 3.344. Kenya and Korea, Rep. are excluded for lack of a fertility row.",
    h1: "Do countries with older populations also have lower fertility?",
    shortAnswer:
      "Mostly inverse in this sample, with exceptions. Of the older-population rows, 23 join to a fertility row and Kenya and Korea, Rep. are excluded. Japan has the highest older-population share at 29.994 percent with fertility 1.15, Spain 21.642 with 1.1, and China 14.911 with 1.013. But Denmark is at 21.119 percent with 1.47 births per woman, above Japan's 1.15, and Ghana at 3.788 percent has the highest fertility, 3.344.",
    tableCaption:
      "Older-population share and fertility rate, sorted by the older-population share. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the older-population share, highest first.",
    sections: [
      {
        heading: "High shares mostly come with low fertility",
        paragraphs: [
          "Japan (29.994 percent, 1.15 births per woman), Italy (25.098, 1.18), Finland (24.202, 1.25), Germany (23.703, 1.36) and Spain (21.642, 1.1) sit at the top of the share column and near the bottom of the fertility column. China is 14.911 with 1.013, the lowest fertility in the joined set."
        ]
      },
      {
        heading: "The exceptions",
        paragraphs: [
          "Denmark is 21.119 with 1.47, higher fertility than Japan, Italy, Finland, Germany and Spain. Israel is 12.692 with 2.87, and Ghana 3.788 with 3.344. Argentina is 12.634 with 1.504 and Colombia 10.2 with 1.634. A single cross-section allows many such reversals."
        ]
      },
      {
        heading: "Why the two numbers describe different generations",
        paragraphs: [
          "The older-population share reflects births, deaths and migration over decades. Fertility is a period rate for the latest year. Today's births reach the older group only after a long lag, so the pairing cannot show cause and effect in either direction."
        ]
      }
    ],
    caveats: [
      "The older-population share covers 2018 to 2025; fertility covers 2017 to 2024.",
      "Two rows, Kenya and Korea, Rep., are excluded because no fertility note joins them.",
      "Fertility is a period measure, not the completed family size of any cohort.",
      "The older-population share reflects past cohorts, not today's births.",
      "No cause is attributed to either series, and the pair cannot show whether fertility shapes aging or the reverse.",
      "National averages hide age structure, migration and regional differences.",
      "The 23 joined rows are a sample, not the world."
    ],
    definitions: [
      { term: "Older-population share", meaning: "The fraction of residents at or above the old-age cutoff used by the source, in percent." },
      { term: "Total fertility rate", meaning: "The births per woman implied by one year's age-specific birth rates." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether low fertility causes an older population, since the share reflects cohorts born decades ago.",
      "What migration did to either number.",
      "How the pair will look when today's births reach older ages."
    ],
    wouldChange: [
      "Cohort fertility measures that follow one generation.",
      "Migration and age-structure components.",
      "A longer series that links births to the later share."
    ]
  },
  {
    slug: "renewable-share-and-electricity-access",
    eyebrow: "Renewable electricity and access · 25 joined countries",
    title: "Renewable share ranges from 1.507 to 79.911 percent while electricity access is near universal",
    description:
      "Every one of the 25 rows joins. Access runs from 91.9 percent in Ghana to 100, while the renewable share spans 1.507 in Bangladesh to 79.911 in Austria.",
    h1: "Does a higher renewable share come with wider electricity access?",
    shortAnswer:
      "Not in this sample. All 25 rows join and none is excluded. Latest access runs from 91.9 percent in Ghana to 100 in most countries, while the renewable share runs from 1.507 percent in Bangladesh to 79.911 in Austria. Israel has 100 percent access with a 7.631 percent renewable share, and Bangladesh records 99.5 percent access with 1.507. Ghana's access rose from 79 to 91.9 while its renewable share fell from 64.901 to 34.867.",
    tableCaption:
      "Renewable electricity share and electricity access, sorted by the renewable share. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the renewable share, highest first.",
    sections: [
      {
        heading: "Access is close to saturated here",
        paragraphs: [
          "The lowest latest access in the set is Ghana's 91.9 percent. Most countries report 100, including Austria, Denmark, Canada, Finland, Spain, Italy, the United Kingdom, Germany, China, Japan, Israel and Egypt. Access in this sample is not the variable that separates countries."
        ]
      },
      {
        heading: "The renewable share is not ordered by access",
        paragraphs: [
          "Austria pairs 100 percent access with 79.911 percent renewable output, Denmark 100 with 78.959 and Brazil 99.8 with 77.375. Israel pairs 100 with 7.631, Egypt 100 with 12.196 and Japan 100 with 21.101. Bangladesh reaches 99.5 with 1.507."
        ]
      },
      {
        heading: "What the two figures count",
        paragraphs: [
          "Access is the share of people with an electricity connection. The renewable share is renewable output divided by total output. A country can connect more homes while adding fossil generation, or add renewables while demand grows faster. Two indicators moving together or apart cannot show which happened."
        ]
      }
    ],
    caveats: [
      "The renewable share covers 2014 to 2021; access covers 2017 to 2024.",
      "No row is excluded; all 25 join.",
      "Access measures connection, not reliability, quality or affordability.",
      "The renewable share depends on total generation, not only on renewable output.",
      "No cause is attributed to either series, and the pair cannot show whether access or generation moved first.",
      "Both are national aggregates.",
      "The 25 countries are a sample, not the world."
    ],
    definitions: [
      { term: "Renewable electricity output share", meaning: "Renewable generation divided by total generation, in percent." },
      { term: "Electricity access", meaning: "The share of the population with an electricity connection." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether adding renewables widened or narrowed access.",
      "How reliable the supply is for those connected.",
      "What the generation mix is beyond the renewable share."
    ],
    wouldChange: [
      "Total generation in terawatt-hours.",
      "Outage and reliability data.",
      "A harmonized definition of access across countries."
    ]
  },
  {
    slug: "inflation-and-unemployment",
    eyebrow: "Inflation and unemployment · 24 joined countries",
    title: "Inflation and unemployment: the expected trade-off does not show in 24 countries",
    description:
      "Ghana pairs 14.205 percent inflation with 2.979 unemployment; Finland pairs 0.333 with 9.461. Spain and France are excluded.",
    h1: "Do countries with higher inflation have lower unemployment?",
    shortAnswer:
      "No consistent trade-off appears. Of the inflation rows, 24 join to an unemployment row and Spain and France are excluded. Ghana has the highest latest inflation at 14.205 percent with 2.979 percent unemployment, while Finland has 0.333 inflation with the highest unemployment in the joined set, 9.461. Chile pairs 4.213 with 8.974, and Sri Lanka has the lowest inflation, -4.764, with 4.005 unemployment.",
    tableCaption:
      "Inflation and unemployment, sorted by inflation. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by inflation, highest first.",
    sections: [
      {
        heading: "High inflation does not mean low unemployment here",
        paragraphs: [
          "Ghana (14.205, 2.979), Egypt (14.073, 6.781) and Bangladesh (8.769, 3.778) have the three highest inflation readings. Finland pairs 0.333 inflation with 9.461 unemployment, the highest rate in the joined set.",
          "The inflation median of the set is 2.874. Unemployment around it ranges from 2.451 in Japan to 9.461 in Finland, with no matching order."
        ]
      },
      {
        heading: "Direction within countries differs",
        paragraphs: [
          "Brazil's unemployment fell from 12.329 to 5.97 while inflation rose from 3.665 to 5.017. Italy's unemployment fell from 10.538 to 6.391 while inflation rose from 1.137 to 1.532. Finland's unemployment rose from 7.361 to 9.461 while inflation fell from 1.099 to 0.333.",
          "The same direction in one series pairs with both directions in the other."
        ]
      },
      {
        heading: "Two rates, many missing links",
        paragraphs: [
          "Inflation is a rate of change in prices; unemployment is the share of the labour force seeking work. Neither identifies the other's cause. A cross-section of 24 countries cannot show whether one responds to the other, or in which direction."
        ]
      }
    ],
    caveats: [
      "Both series cover 2018 to 2025 for these rows.",
      "Spain and France are excluded because no unemployment note joins them.",
      "Unemployment definitions and surveys differ by country; some are modelled estimates.",
      "Inflation is a rate of change, not a price level.",
      "No cause is attributed to either series, and the pair cannot establish a direction between the two rates.",
      "National averages hide differences by region, age and income.",
      "The 24 joined rows are a sample of labour markets."
    ],
    definitions: [
      { term: "Consumer price inflation", meaning: "The annual percent change in the consumer price index." },
      { term: "Unemployment rate", meaning: "The share of the labour force without work and looking for it; the source may model it differently by country." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether inflation caused unemployment or the reverse.",
      "How the pair behaves within one country over time.",
      "How different households experience either rate."
    ],
    wouldChange: [
      "Higher-frequency, aligned data.",
      "A model with output gaps and expectations.",
      "Wage and participation data."
    ]
  },
  {
    slug: "dpt-coverage-and-maternal-mortality",
    eyebrow: "DPT immunization and maternal mortality · 25 joined countries",
    title: "DPT coverage spans 75 to 99 percent while maternal mortality spans 2 to 234",
    description:
      "Ghana pairs 95 percent DPT with 234 maternal deaths per 100,000 births; Japan pairs 99 with 3. Twenty-one DPT rows are excluded.",
    h1: "Does higher DPT coverage go with lower maternal mortality?",
    shortAnswer:
      "Not in this sample. Of the DPT rows, 25 join to a maternal-mortality row and 21 are excluded. DPT coverage runs from 75 percent in Argentina to 99 in Japan, a narrow band, while the maternal ratio runs from 2 per 100,000 live births in Israel and Australia to 234 in Ghana. Ghana has 95 percent DPT, Bangladesh 97 with 115, and Argentina 75 with 33.",
    tableCaption:
      "DPT coverage and maternal mortality ratio, sorted by DPT coverage. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by DPT coverage, highest first.",
    sections: [
      {
        heading: "One column is narrow, the other wide",
        paragraphs: [
          "DPT coverage moves between 75 and 99 percent. Maternal mortality moves from 2 to 234 per 100,000 live births. A narrow band on one axis can still contain the whole range of the other."
        ]
      },
      {
        heading: "Rank is not monotonic",
        paragraphs: [
          "Ghana (95, 234) and Bangladesh (97, 115) have high DPT coverage and high maternal ratios. Japan (99, 3), Israel (98, 2) and Spain (94, 3) combine high coverage with low ratios. Argentina has the lowest coverage, 75, and a ratio of 33, below Bangladesh's 115. Kenya pairs 91 with 149."
        ]
      },
      {
        heading: "What the two measures record",
        paragraphs: [
          "DPT coverage is an estimated share of the target population receiving doses. The maternal ratio is maternal deaths per 100,000 live births. They describe different parts of the health system, and two indicators cannot establish that one causes the other."
        ]
      }
    ],
    caveats: [
      "DPT covers 2017 to 2024; maternal mortality covers 2016 to 2023.",
      "21 of the DPT rows are excluded because no maternal-mortality note joins them.",
      "Maternal mortality is a ratio per 100,000 live births, not a count of deaths.",
      "DPT coverage is an estimate that can combine administrative and survey data.",
      "No cause is attributed to either series, and the pair cannot show that vaccination drives maternal survival.",
      "National averages hide differences by region, income and cause.",
      "The 25 joined rows are a sample of countries with both notes."
    ],
    definitions: [
      { term: "DPT immunization coverage", meaning: "The estimated share of the target population that received the counted DPT doses." },
      { term: "Maternal mortality ratio", meaning: "Maternal deaths per 100,000 live births in a period." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether vaccination reduces maternal deaths, since the two describe different processes.",
      "How many maternal deaths or births underlie the ratio.",
      "What differs within a country."
    ],
    wouldChange: [
      "Counts of maternal deaths and live births.",
      "Subnational DPT coverage.",
      "Cause-of-death data."
    ]
  },
  {
    slug: "health-spending-and-hospital-beds",
    eyebrow: "Health spending and hospital beds · 24 joined countries",
    title: "Germany spends the most of GDP on health while Korea has the most hospital beds",
    description:
      "Germany pairs 12.267 percent of GDP with 7.55 beds per 1,000 people; Korea pairs 8.677 with 12.81. Canada and the United Kingdom spend 11.31 and 11.133 percent with 2.54 and 2.42 beds.",
    h1: "Does higher health spending come with more hospital beds?",
    shortAnswer:
      "No consistent ranking appears. Of the health-spending rows, 24 join to a hospital-beds row and India, Kenya and Morocco are excluded. Germany ends at 12.267 percent of GDP with 7.55 beds per 1,000 people, while Korea, Rep. has 8.677 percent spending and the most beds at 12.81. Canada and the United Kingdom spend 11.31 and 11.133 percent with 2.54 and 2.42 beds, and Japan spends 10.74 with 12.59 beds.",
    tableCaption:
      "Health spending as a share of GDP and hospital beds per 1,000 people, sorted by health spending. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by health spending, highest first.",
    sections: [
      {
        heading: "The two columns rank countries differently",
        paragraphs: [
          "Germany leads spending at 12.267 percent but sits below Japan (12.59) and Korea (12.81) in beds. Korea has the most beds and 8.677 percent spending, below the set's median of 9.731. Canada and the United Kingdom are above 11 percent spending with 2.54 and 2.42 beds."
        ]
      },
      {
        heading: "The spread in each column",
        paragraphs: [
          "Spending runs from 2.17 percent in Bangladesh to 12.267 in Germany. Beds run from 0.69 in Ghana to 12.81 in Korea. A country can be high in one column and low in the other: Chile spends 10.531 with 1.94 beds, and Japan spends 10.74 with 12.59."
        ]
      },
      {
        heading: "What each ratio includes",
        paragraphs: [
          "Health spending is a share of GDP, public and private combined. Beds per 1,000 people is a stock of facilities, not their use, staffing or quality. The two can move independently, and this cross-section cannot show either causing the other."
        ]
      }
    ],
    caveats: [
      "Health spending covers 2016 or 2017 to 2023 or 2024; beds cover different years, starting as early as 1985 for Ghana.",
      "India, Kenya and Morocco are excluded because no hospital-beds note joins them.",
      "Spending is a share of GDP, so a shrinking economy can raise it without more care.",
      "Beds count availability, not occupancy, staffing or equipment.",
      "No cause is attributed to either series, and the pair cannot show whether spending or beds respond to the other.",
      "National averages hide differences in coverage and who pays.",
      "The 24 joined rows are a sample."
    ],
    definitions: [
      { term: "Current health expenditure", meaning: "Total health spending as a share of GDP, public and private sources combined." },
      { term: "Hospital beds", meaning: "Inpatient beds per 1,000 people, as reported by the source." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether more spending buys more beds or better care.",
      "How beds are used or staffed.",
      "What the public and private split of spending is."
    ],
    wouldChange: [
      "Spending per person in constant dollars.",
      "Occupancy and staffing data.",
      "Aligned years for both series."
    ]
  },
  {
    slug: "extreme-poverty-and-gdp-per-capita",
    eyebrow: "Extreme poverty and GDP per capita · 33 joined countries",
    title: "Extreme poverty and GDP per capita agree at the ends but not in the middle",
    description:
      "Nigeria pairs 41.8 percent poverty with USD 1,224.254 per person; Ireland pairs 0.1 with USD 131,592.462. China and Malaysia end at 0 with USD 13,861.97 and USD 13,124.555.",
    h1: "Do countries with lower GDP per capita have more extreme poverty?",
    shortAnswer:
      "At the ends, yes. Of the poverty rows, 33 join to a GDP-per-capita row and Indonesia is excluded. Nigeria has the highest poverty rate, 41.8 percent, and the lowest GDP per capita in the joined set, USD 1,224.254. The United States pairs 1.1 percent with USD 90,026.516, and Ireland 0.1 percent with USD 131,592.462. But China and Malaysia both end at 0 percent with USD 13,861.97 and USD 13,124.555, far below Norway's USD 94,594.193 at 0.2 percent.",
    tableCaption:
      "Extreme poverty headcount and GDP per capita, sorted by the poverty rate. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the poverty rate, highest first.",
    sections: [
      {
        heading: "The ends line up",
        paragraphs: [
          "Nigeria (41.8 percent, USD 1,224.254) is highest in poverty and lowest in GDP. South Africa (17.4, USD 6,597.715) and the Philippines (5.3, USD 4,170.724) follow in poverty with low incomes. Japan (1.2, USD 35,951.045), the United States (1.1, USD 90,026.516) and Ireland (0.1, USD 131,592.462) are low in poverty with high incomes."
        ]
      },
      {
        heading: "The middle does not",
        paragraphs: [
          "China and Malaysia reach 0 percent at USD 13,861.97 and USD 13,124.555, while Norway is at 0.2 percent with USD 94,594.193 and the Netherlands 0.1 with USD 73,683.917. Thailand reaches 0 at USD 8,056.564. Rounded zeros make small differences invisible."
        ]
      },
      {
        heading: "Different clocks, different measures",
        paragraphs: [
          "Poverty windows are long and start as early as 1983; the GDP pair covers 2018 to 2025. The two columns describe different years and different households. A cross-section cannot say whether growth reduced poverty or poverty reduced growth."
        ]
      }
    ],
    caveats: [
      "Poverty windows differ by country and run from 1983 to 2025; GDP covers 2018 to 2025.",
      "Indonesia is excluded because no GDP-per-capita note joins it.",
      "The poverty line is USD 3.00 a day, one threshold among many.",
      "A 0 reading is a rounded zero, not proof that nobody is poor.",
      "GDP per capita is in current US dollars and is an average.",
      "No cause is attributed to either series, and the pair cannot show whether growth or poverty moved first.",
      "The 33 joined rows are a sample, not the world."
    ],
    definitions: [
      { term: "Poverty headcount ratio", meaning: "The share of the population living below USD 3.00 a day." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether economic growth reduced poverty.",
      "Whether the same people are counted in both series.",
      "How the distribution of income changed."
    ],
    wouldChange: [
      "Household survey and national accounts from the same years.",
      "Distributional data such as median income.",
      "Purchasing-power-adjusted GDP."
    ]
  },
  {
    slug: "population-and-urban-share",
    eyebrow: "Population and urban share · 24 joined countries",
    title: "Population size does not order urban share: India is 35.689 percent urban and Japan 92.3",
    description:
      "India has 1,463.866 million people and Bangladesh 175.687 million, yet Bangladesh is less urban at 33.24 percent. Argentina is 92.352 percent urban with 45.851 million.",
    h1: "Are larger countries more urban?",
    shortAnswer:
      "No. Of the population rows, 24 join to an urban-share row and 23 are excluded. India, the largest at 1,463.866 million, is 35.689 percent urban, while China at 1,406.585 million is 66.343. Argentina has the highest urban share, 92.352 percent, at 45.851 million, and Bangladesh the lowest, 33.24, at 175.687 million. Ireland, the smallest at 5.484 million, is 64.588 percent urban.",
    tableCaption:
      "Population in millions and urban share, sorted by population. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by population, largest first.",
    sections: [
      {
        heading: "Size and share are different measures",
        paragraphs: [
          "India and China differ by little in population, 1,463.866 against 1,406.585 million, but by a wide margin in urban share, 35.689 against 66.343 percent. Japan, at 123.367 million, is 92.3 percent urban, while Bangladesh, at 175.687 million, is 33.24 percent."
        ]
      },
      {
        heading: "The small countries are not all rural",
        paragraphs: [
          "Ireland (5.484 million) is 64.588 percent urban, Denmark (6.009) is 88.846 and Finland (5.646) is 74.525. Argentina (45.851 million) is the most urban at 92.352, ahead of Japan (92.3) and Israel (91.578)."
        ]
      },
      {
        heading: "What the share counts",
        paragraphs: [
          "Urban is a national classification, not a fixed physical measure, so a settlement counted as urban in one country may be rural in another. Population totals also hide age structure. Neither series shows why people live where they do."
        ]
      }
    ],
    caveats: [
      "Both series cover 2018 to 2025 for these rows.",
      "23 population rows are excluded because no urban-share note joins them.",
      "Each country defines urban by its own criteria.",
      "Population figures are estimates that can be revised.",
      "No cause is attributed to either series, and the pair cannot show whether population growth drives urbanization.",
      "A national total hides regional and age differences.",
      "The 24 joined rows are a sample."
    ],
    definitions: [
      { term: "Population", meaning: "Resident population at mid-year, in millions." },
      { term: "Urban population share", meaning: "The share of the population in areas the national authority classifies as urban." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether population growth pushes people into cities.",
      "How large or dense the cities are.",
      "What services urban residents receive."
    ],
    wouldChange: [
      "City-level population data.",
      "A harmonized urban definition.",
      "Migration and natural-increase components."
    ]
  },
  {
    slug: "energy-and-electricity-use",
    eyebrow: "Energy use and electric power · 20 joined countries",
    title: "Energy and electricity use agree at the top and bottom, but split in the middle",
    description:
      "Canada leads both at 7,119.377 kg of oil equivalent and 14,654.64 kWh per person. Israel uses 2,442.937 kg but 7,202.849 kWh; Germany 2,874.383 and 6,060.06.",
    h1: "Does higher energy use per person mean higher electricity use per person?",
    shortAnswer:
      "Usually, but not always. Of the energy-use rows, 20 join to an electric-power row and five are excluded. Canada is highest in both, at 7,119.377 kg of oil equivalent and 14,654.64 kWh per person, while Bangladesh has the lowest energy use, 288.333, and Ghana the lowest electric power, 597.896. In the middle the order splits: Israel uses 2,442.937 kg but 7,202.849 kWh, while Germany uses 2,874.383 kg and 6,060.06 kWh.",
    tableCaption:
      "Energy use in kg of oil equivalent and electric power in kWh per person, sorted by energy use. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by energy use, highest first.",
    sections: [
      {
        heading: "Top and bottom agree",
        paragraphs: [
          "Canada (7,119.377 kg, 14,654.64 kWh) leads both columns, but Finland (5,647.367, 15,056.932) uses less total energy and more electricity. At the other end, Bangladesh is lowest in energy (288.333) and Ghana lowest in power (597.896); Bangladesh's power reading is 632.096."
        ]
      },
      {
        heading: "The middle order splits",
        paragraphs: [
          "Belgium uses 4,076.621 kg and 6,963.115 kWh, above Austria's 3,294.053 kg but below Austria's 8,050.14 kWh. Germany's 2,874.383 kg with 6,060.06 kWh sits above Israel's 2,442.937 kg, yet Israel's 7,202.849 kWh is higher. Denmark (2,492.572, 6,373.094) and Switzerland (2,482.975, 7,111.186) show the same reversal."
        ]
      },
      {
        heading: "What each measure includes",
        paragraphs: [
          "Energy use aggregates all fuels on a common oil-equivalent scale. Electric power is one carrier, measured in kWh. A country can burn more fuel outside the power sector, or generate more electricity per unit of energy. Per-capita averages also hide industry and households."
        ]
      }
    ],
    caveats: [
      "Energy use covers 2017 to 2024; electric power covers 2017 or 2018 to 2024 or 2025.",
      "Five rows are excluded because no counterpart note joins them.",
      "Energy use aggregates different fuels; electric power is one carrier.",
      "Per-capita averages hide industry, households and grid losses.",
      "No cause is attributed to either series, and the pair cannot show whether energy use drives electricity use.",
      "The units differ: kg of oil equivalent and kWh.",
      "The 20 joined rows are a sample."
    ],
    definitions: [
      { term: "Energy use per capita", meaning: "Primary energy use divided by population, in kg of oil equivalent." },
      { term: "Electric power consumption per capita", meaning: "Electricity consumed divided by population, in kWh." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "What fuels make up energy use.",
      "How much electricity goes to households versus industry.",
      "Whether one series drives the other."
    ],
    wouldChange: [
      "A fuel-mix breakdown.",
      "Sector-level consumption.",
      "Aligned years for both series."
    ]
  },
  {
    slug: "business-density-and-unemployment",
    eyebrow: "New business density and unemployment · 22 joined countries",
    title: "New business registrations and unemployment show no clear pattern across 22 countries",
    description:
      "The United Kingdom leads at 19.191 registrations per 1,000 people with 4.746 percent unemployment; Finland pairs 5.971 with 9.461. Spain, France and Indonesia are excluded.",
    h1: "Do countries with more new businesses have lower unemployment?",
    shortAnswer:
      "No clear pattern appears. Of the new-business-density rows, 22 join to an unemployment row and Spain, France and Indonesia are excluded. The United Kingdom has the highest density, 19.191 registrations per 1,000 people, with 4.746 percent unemployment, while Finland has 5.971 with the highest unemployment, 9.461. Bangladesh has the lowest density, 0.065, with 3.778, and Colombia 2.222 with 8.29.",
    tableCaption:
      "New business density and unemployment, sorted by business density. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by new business density, highest first.",
    sections: [
      {
        heading: "The ranking does not line up",
        paragraphs: [
          "The United Kingdom (19.191, 4.746) and Australia (18.061, 4.09) lead density with moderate unemployment. Chile has 9.09 density and 8.974 unemployment, Colombia 2.222 and 8.29, and Finland 5.971 and 9.461. Bangladesh, at 0.065 density, has 3.778 unemployment, lower than Finland's."
        ]
      },
      {
        heading: "A flow and a stock",
        paragraphs: [
          "New business density counts registrations in a year. Unemployment counts people seeking work at a point in time. The two numbers describe a flow and a stock, and nothing in the pair requires them to move in opposite directions."
        ]
      },
      {
        heading: "What the register leaves out",
        paragraphs: [
          "Registers cover formal companies only. Informal work, business survival and hiring are outside the count, and unemployment says nothing about the quality of the jobs that exist."
        ]
      }
    ],
    caveats: [
      "Business density windows differ, first years 2015 to 2017 and latest 2022 to 2024; unemployment covers 2018 to 2025.",
      "Spain, France and Indonesia are excluded because no unemployment note joins them.",
      "Registrations are formal companies, not every enterprise.",
      "Unemployment measures job search, not job quality or hours.",
      "No cause is attributed to either series, and the pair cannot show whether new firms reduce joblessness.",
      "National averages hide regional and sector differences.",
      "The 22 joined rows are a sample."
    ],
    definitions: [
      { term: "New business density", meaning: "Newly registered businesses per 1,000 people in a year." },
      { term: "Unemployment rate", meaning: "The share of the labour force without work and seeking it, as the source defines it for each country." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether new businesses hire the unemployed.",
      "How many registrations survive.",
      "How large the informal sector is."
    ],
    wouldChange: [
      "Business survival and hiring data.",
      "Informal-sector surveys.",
      "Aligned years for both series."
    ]
  },
  {
    slug: "gdp-per-capita-and-household-consumption",
    eyebrow: "GDP per capita and household consumption · 25 joined countries",
    title: "Ireland leads GDP per capita here, but its households consume less than Switzerland's",
    description:
      "Ireland pairs USD 131,592.462 per person with USD 24,485.607 of household consumption; Switzerland pairs USD 114,769.012 with USD 46,013.003. Twenty-two GDP rows have no consumption note.",
    h1: "Does higher GDP per capita mean more household consumption per person?",
    shortAnswer:
      "Not in this sample. Of the 47 GDP-per-capita rows, 25 join to a household consumption row and 22 are excluded. Ireland has the highest GDP per capita, USD 131,592.462, but household consumption of USD 24,485.607, below Switzerland's USD 46,013.003 at USD 114,769.012 and below Denmark, Australia, the United Kingdom and Canada. Kenya pairs USD 2,362.861 with USD 1,412.627, and India USD 2,702.48 with USD 1,502.64. A cross-section of two indicators cannot establish a causal direction.",
    tableCaption:
      "GDP per capita and household consumption per capita, sorted by GDP per capita. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by GDP per capita, highest first.",
    sections: [
      {
        heading: "The top of one column is not the top of the other",
        paragraphs: [
          "Ireland records USD 131,592.462 per person and USD 24,485.607 in household consumption. Switzerland records USD 114,769.012 and USD 46,013.003, and Denmark USD 76,970.154 and USD 27,336.259. Australia, at USD 65,129.723, has consumption of USD 33,633.916, second in the set after Switzerland.",
          "Ireland's consumption is also below the United Kingdom's USD 29,689.124, though Ireland's GDP is more than twice the UK figure."
        ]
      },
      {
        heading: "Ranks invert in the middle and at the bottom",
        paragraphs: [
          "Belgium pairs USD 60,750.274 with USD 22,972.421, Canada USD 55,697.664 with USD 26,971.983 and the United Kingdom USD 57,601.962 with USD 29,689.124. Belgium has the highest GDP of the three and the lowest consumption.",
          "Egypt, Arab Rep. pairs USD 3,085.807 of GDP with USD 3,747.253 of household consumption, so the consumption reading is above the GDP reading. Ghana, at a similar GDP of USD 3,257.159, records USD 1,728.423. The two series come from different notes and need not share a price base."
        ]
      },
      {
        heading: "What a country average cannot show",
        paragraphs: [
          "Each row is a national average, not a household. GDP includes investment, government spending, exports and corporate income that never reach households, and consumption per capita averages spending across rich and poor households alike.",
          "Several rows also use different windows: Japan's GDP runs 2018 to 2025 while its consumption runs 2017 to 2024, and China's and Ghana's consumption windows also start in 2017."
        ]
      }
    ],
    caveats: [
      "Of the 47 GDP-per-capita rows, 25 join to a household consumption row; the other 22 have no matching note, including Norway, the United States, Korea, Rep. and Sweden.",
      "The windows differ by country: GDP per capita mostly 2018 to 2025, household consumption mostly the same but 2017 to 2024 for Japan, China and Ghana.",
      "Both columns are labelled USD, but they are separate national-accounts series and the source does not say they share a price base, so cross-column level comparisons are approximate.",
      "No cause is attributed to either series, and the pair cannot show whether income growth raises consumption or consumption drives income.",
      "GDP per capita is not a household income measure, and consumption per capita is not a median.",
      "Household consumption includes spending by nonprofits serving households, not only spending by households.",
      "The joined rows are the countries with notes in both series, not every country."
    ],
    definitions: [
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in US dollars as reported by the source." },
      { term: "Household consumption per capita", meaning: "Spending by households and the nonprofits serving them, divided by population, in US dollars as reported by the source." },
      { term: "Joined row", meaning: "A country with a note in both series. Its pair columns can cover different years from its main columns." }
    ],
    cannotAnswer: [
      "Whether higher GDP per capita causes higher household consumption, the reverse, or neither.",
      "How income is distributed among households in any country.",
      "Why Ireland's consumption is lower than Switzerland's despite higher GDP per capita."
    ],
    wouldChange: [
      "Purchasing-power-adjusted figures for both series.",
      "Distributional data such as median household income.",
      "Both series aligned to the same years and price base."
    ]
  },
  {
    slug: "household-consumption-and-imports",
    eyebrow: "Household consumption and imports · 47 joined countries",
    title: "Household consumption and imports mostly rise together, but Singapore imports far more than its households spend",
    description:
      "The United States pairs USD 19.896 trillion of household consumption with USD 4.114 trillion of imports. Singapore imports USD 0.86 trillion against USD 0.188 trillion of household spending. All 47 rows join.",
    h1: "Do countries that consume more at home also import more?",
    shortAnswer:
      "Broadly in levels, with striking exceptions. All 47 household consumption rows join to an import row and none is excluded. The United States has the largest household consumption, USD 19.896 trillion, and the largest imports, USD 4.114 trillion, both in 2024. China follows at USD 7.486 trillion of consumption in 2024 and USD 3.292 trillion of imports in 2025. But Singapore imports USD 0.86 trillion against household consumption of USD 0.188 trillion, and Ireland USD 0.721 trillion against USD 0.182 trillion. Two indicators in one cross-section cannot show which drives which.",
    tableCaption:
      "Household consumption expenditure and imports of goods and services, sorted by household consumption. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by household consumption expenditure, highest first.",
    sections: [
      {
        heading: "The largest economies lead both columns",
        paragraphs: [
          "The United States is first in both: USD 19.896 trillion of household consumption and USD 4.114 trillion of imports, both for 2024. China is second in both, USD 7.486 trillion and USD 3.292 trillion, though its import figure is for 2025 while its consumption figure is for 2024.",
          "Germany (USD 2.687 trillion and USD 1.923 trillion), the United Kingdom (USD 2.419 trillion and USD 1.275 trillion) and France (USD 1.821 trillion and USD 1.138 trillion) also sit high in both columns."
        ]
      },
      {
        heading: "Small open economies break the pattern",
        paragraphs: [
          "Singapore has household consumption of USD 0.188 trillion and imports of USD 0.86 trillion, and Ireland USD 0.182 trillion and USD 0.721 trillion. Both import several times what their households spend, a gap that could reflect re-exports or production for foreign markets, though this pair cannot show it.",
          "The Netherlands (USD 0.574 trillion of consumption, USD 0.926 trillion of imports) and Belgium (USD 0.38 trillion and USD 0.562 trillion) show the same inversion. Viet Nam pairs USD 0.274 trillion with USD 0.474 trillion."
        ]
      },
      {
        heading: "Two columns can move in opposite directions",
        paragraphs: [
          "Japan's household consumption fell from USD 2.702 trillion in 2017 to USD 2.224 trillion in 2024, while its imports rose from USD 0.83 trillion to USD 0.958 trillion. Korea, Rep. shows a smaller version: consumption USD 0.901 trillion to USD 0.899 trillion, imports USD 0.643 trillion to USD 0.76 trillion.",
          "Sri Lanka runs the other way: consumption rose from USD 0.0569 trillion to USD 0.073 trillion while imports slipped from USD 0.0268 trillion to USD 0.025 trillion."
        ]
      }
    ],
    caveats: [
      "All 47 household consumption rows join to an import row; none is excluded.",
      "Windows differ by country: the United States, Japan and Ghana cover 2017 to 2024 on both columns; China covers 2017 to 2024 for consumption and 2018 to 2025 for imports; India's imports run 2022 to 2025. Most other rows cover 2018 to 2025.",
      "Both series are in current US dollars, so the levels mix volumes with prices and exchange rates.",
      "Imports include intermediate inputs and capital goods, not only what households buy.",
      "No cause is attributed to either series, and the pair cannot show whether consumption drives imports or imports enable consumption.",
      "Household consumption includes nonprofits and does not subtract the imports embodied in what households buy.",
      "The joined countries are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Household consumption expenditure", meaning: "Final consumption spending by households and the nonprofits serving them, in current US dollars." },
      { term: "Imports of goods and services", meaning: "Goods and services bought from the rest of the world, valued in current US dollars." },
      { term: "Joined row", meaning: "A country with a note in both series. The pair columns keep their own years, which can differ from the main columns'." }
    ],
    cannotAnswer: [
      "How much of each country's imports end up in household consumption rather than investment or re-exports.",
      "Whether rising consumption causes imports to rise, or the reverse.",
      "What share of the imported value is actually produced at home."
    ],
    wouldChange: [
      "Import breakdowns by end use: consumption, intermediate and capital.",
      "Constant-price or purchasing-power-adjusted values.",
      "Re-export and foreign-owned production data for the small open economies."
    ]
  },
  {
    slug: "imports-and-exports",
    eyebrow: "Imports and exports · 40 joined countries",
    title: "France leads this 40-country trade set, but the biggest traders are not in it",
    description:
      "France pairs USD 1.138 trillion of imports with USD 1.124 trillion of exports; Ireland pairs USD 0.721 trillion with USD 1.011 trillion. Seven rows are excluded, including the United States, China and Germany.",
    h1: "How closely do imports and exports track each other across these countries?",
    shortAnswer:
      "Closely in most rows, but the set is not the world's largest traders. Of the import rows, 40 join to an export row and seven are excluded, including the United States, China, Germany, Japan, the United Kingdom and India. France has the largest figures in the joined set, USD 1.138 trillion of imports and USD 1.124 trillion of exports. Ireland pairs USD 0.721 trillion of imports with USD 1.011 trillion of exports, and Singapore USD 0.86 trillion with USD 1.074 trillion. Egypt, Arab Rep. runs the other way, USD 0.115 trillion of imports against USD 0.072 trillion of exports.",
    tableCaption:
      "Imports and exports of goods and services, sorted by imports. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by imports, highest first.",
    sections: [
      {
        heading: "The set starts below the biggest traders",
        paragraphs: [
          "France leads both columns at USD 1.138 trillion of imports and USD 1.124 trillion of exports, followed by the Netherlands (USD 0.926 trillion and USD 1.075 trillion) and Singapore (USD 0.86 trillion and USD 1.074 trillion). The United States, China, Germany, Japan, the United Kingdom and India all have import notes but no export note in this set, so they are absent.",
          "That makes any statement about the largest traders in the world impossible from this table. It describes the 40 countries where both notes exist."
        ]
      },
      {
        heading: "Surpluses and deficits go both ways",
        paragraphs: [
          "Ireland exports USD 1.011 trillion against USD 0.721 trillion of imports, the largest surplus in the joined set. Singapore (USD 1.074 trillion against USD 0.86 trillion) and the Netherlands (USD 1.075 trillion against USD 0.926 trillion) also export more than they import.",
          "Egypt, Arab Rep. imports USD 0.115 trillion and exports USD 0.072 trillion; Pakistan USD 0.07 trillion against USD 0.041 trillion; Bangladesh USD 0.077 trillion against USD 0.051 trillion. Ghana flips over its window: imports USD 0.0221 trillion to USD 0.028 trillion, exports USD 0.0205 trillion to USD 0.029 trillion, so exports end above imports."
        ]
      },
      {
        heading: "Why a surplus is not a verdict",
        paragraphs: [
          "A trade surplus is exports minus imports of goods and services. It says nothing about income, investment or the exchange rate, and a deficit is not evidence that a country is losing. The pair cannot show whether a surplus came from strong exports, weak domestic demand or a currency movement.",
          "The two series are also gross flows, so components that cross borders more than once are counted in both imports and exports."
        ]
      }
    ],
    caveats: [
      "Of the import rows, 40 join to an export row and seven are excluded: Japan, Germany, the United States, the United Kingdom, Brazil, China and India.",
      "Ghana is the only joined row with a 2017 to 2024 window; the rest cover 2018 to 2025.",
      "Both series are in current US dollars, so the comparison mixes trade volumes with prices and exchange rates.",
      "Trade is measured gross: imported components embodied in exports are counted in both columns.",
      "No cause is attributed to either series, and the pair cannot show whether a surplus follows from policy, demand or prices.",
      "Exports minus imports here is not the current account, which also includes income flows and transfers.",
      "The joined countries are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Imports of goods and services", meaning: "Goods and services purchased from abroad, valued in current US dollars by the source." },
      { term: "Exports of goods and services", meaning: "Goods and services sold abroad, valued in current US dollars by the source." },
      { term: "Trade balance", meaning: "Exports minus imports. A positive figure is a surplus, a negative one a deficit. This page shows the two columns, not the balance." }
    ],
    cannotAnswer: [
      "Whether a country's exports are competitive or its imports are excessive.",
      "How much of a trade gap reflects prices, exchange rates or volumes.",
      "What the United States, China and Germany, all excluded here, would do to the ranking."
    ],
    wouldChange: [
      "Export and import notes for the seven excluded countries.",
      "Constant-price or volume trade indices.",
      "The current account, which adds income and transfers."
    ]
  },
  {
    slug: "unemployment-and-labour-force-participation",
    eyebrow: "Unemployment and labor force participation · 22 joined countries",
    title: "Finland has the highest unemployment here and Japan the lowest, but participation does not follow",
    description:
      "Finland pairs 9.461 percent unemployment with 59.681 percent participation; Egypt, Arab Rep. pairs 6.781 with 44.568. Eight unemployment rows have no participation note.",
    h1: "Do countries with higher unemployment also have lower labor force participation?",
    shortAnswer:
      "No consistent trade-off appears. Of the unemployment rows, 22 join to a participation row and eight are excluded. Finland has the highest unemployment, 9.461 percent, with participation of 59.681 percent, while Japan has the lowest, 2.451 percent, with 63.448 percent. Egypt, Arab Rep. records the lowest participation, 44.568 percent, at 6.781 percent unemployment. Ghana's participation fell from 65.282 to 58.524 percent while its unemployment rate fell from 3.204 to 2.979 percent.",
    tableCaption:
      "Unemployment rate and labor force participation, sorted by unemployment. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the unemployment rate, highest first.",
    sections: [
      {
        heading: "The top of the unemployment column is not the bottom of participation",
        paragraphs: [
          "Finland (9.461 percent unemployment, 59.681 percent participation) and Chile (8.974, 62.304) lead unemployment, but their participation is close to the middle. Japan, last on unemployment at 2.451, participates at 63.448 percent, not the highest.",
          "Switzerland records the highest participation, 66.747 percent, with 4.873 percent unemployment, followed by Australia at 66.537 with 4.09. Israel is 65.489 with 3.489 and Denmark 64.935 with 5.529."
        ]
      },
      {
        heading: "Participation can fall while unemployment falls",
        paragraphs: [
          "Ghana's participation dropped from 65.282 to 58.524 percent while its unemployment rate went from 3.204 to 2.979. Brazil's participation fell from 64.501 to 63.139 while unemployment fell from 12.329 to 5.97 percent.",
          "Italy's participation barely moved, 49.621 to 49.302, while unemployment fell from 10.538 to 6.391. Egypt's participation rose from 43.299 to 44.568 while unemployment fell from 9.855 to 6.781."
        ]
      },
      {
        heading: "What the two rates leave out",
        paragraphs: [
          "Unemployment counts people without work who are looking. Participation adds those who are employed. When people stop looking, they leave both measures, so unemployment can improve while fewer people work.",
          "Neither rate says anything about hours, wages, informality or underemployment."
        ]
      }
    ],
    caveats: [
      "Of the unemployment rows, 22 join to a participation row and eight are excluded, including the United States, Kenya, Korea, Rep., Mexico and Nigeria.",
      "Both series cover 2018 to 2025 for every joined row.",
      "Both are annual national rates from surveys, not monthly counts.",
      "No cause is attributed to either series, and the pair cannot show whether unemployment discourages participation or the reverse.",
      "Working-age definitions and job-search criteria can differ between countries.",
      "A fall in unemployment can reflect fewer people looking, not more people working.",
      "The joined rows are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Unemployment rate", meaning: "The share of the labor force without work who are available and looking." },
      { term: "Labor force participation rate", meaning: "People with work plus those actively seeking it, divided by the working-age population." },
      { term: "Joined row", meaning: "A country with a note in both series. The pair columns keep their own years." }
    ],
    cannotAnswer: [
      "Whether high unemployment pushes people out of the labor force, or the reverse.",
      "How many people are underemployed or working informally.",
      "Why Egypt, Arab Rep. has the lowest participation here."
    ],
    wouldChange: [
      "Hours worked and wage data.",
      "Youth and gender-specific participation rates.",
      "A consistent definition of working age across countries."
    ]
  },
  {
    slug: "fertility-and-population",
    eyebrow: "Fertility rate and population · 24 joined countries",
    title: "China has the lowest fertility in this set, yet its population is second only to India's",
    description:
      "Ghana pairs 3.344 births per woman with 35.064 million people; China pairs 1.013 with 1,406.585 million. Germany is excluded.",
    h1: "Do countries with higher fertility have larger populations?",
    shortAnswer:
      "Not in this sample. Of the fertility rows, 24 join to a population row and Germany is excluded. China has the lowest fertility, 1.013 births per woman, and a population of 1,406.585 million, second only to India's 1,463.866 million at fertility 1.962. Ghana has the highest fertility, 3.344, with 35.064 million people, below Egypt's 118.366 million at 2.735. Japan pairs 1.15 with 123.367 million. A single cross-section cannot show whether fertility drives population or the reverse.",
    tableCaption:
      "Fertility rate and population, sorted by fertility. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by fertility rate, highest first.",
    sections: [
      {
        heading: "The fertility ranking says little about size",
        paragraphs: [
          "Ghana (3.344 births per woman, 35.064 million people) and Israel (2.87, 10.123 million) have the two highest fertility rates but small populations relative to India (1.962, 1,463.866 million) and China (1.013, 1,406.585 million).",
          "Egypt, Arab Rep. (2.735, 118.366 million) has more than three times Ghana's population at a lower fertility rate. Japan (1.15, 123.367 million) and Egypt have nearly the same population and very different fertility."
        ]
      },
      {
        heading: "Population still grew almost everywhere",
        paragraphs: [
          "Population shrank only in Japan, from 126.811 to 123.367 million, and Italy, from 59.877 to 58.916 million; every other joined row rose. China's population rose from 1,402.76 to 1,406.585 million even as its fertility rate is the lowest in the set, and India's rose from 1,374.659 to 1,463.866 million.",
          "Ghana rose from 30.638 to 35.064 million at the highest fertility."
        ]
      },
      {
        heading: "Why a period rate and a stock cannot settle the question",
        paragraphs: [
          "Fertility is a period rate: births per woman implied by one year's age-specific rates. Population is a stock that reflects births, deaths and migration accumulated over decades. A country can have low fertility and a growing population for years, and high fertility with a shrinking one if people leave or die young.",
          "The columns also come from different windows, 2017 to 2024 for fertility and 2018 to 2025 for population."
        ]
      }
    ],
    caveats: [
      "Of the fertility rows, 24 join to a population row and Germany is excluded because no population note matches it.",
      "Fertility covers 2017 to 2024; population covers 2018 to 2025, so the pair columns are one year apart.",
      "Fertility is a period measure, not the completed family size of any cohort.",
      "Population counts residents, and migration can dominate births and deaths in a small country.",
      "No cause is attributed to either series, and the pair cannot show whether fertility drives population or the reverse.",
      "A total in millions says nothing about the age structure inside it.",
      "The joined rows are the countries with notes in both series, not every country."
    ],
    definitions: [
      { term: "Total fertility rate", meaning: "The births per woman implied by one year's age-specific birth rates if they persisted." },
      { term: "Population", meaning: "Resident population in millions, as reported by the source." },
      { term: "Joined row", meaning: "A country in both series. Each pair column keeps its own first and latest year." }
    ],
    cannotAnswer: [
      "Whether low fertility will shrink a population, since migration and mortality also move it.",
      "What the age structure of each population is.",
      "Whether fertility causes population size or reflects it."
    ],
    wouldChange: [
      "Births, deaths and net migration shown separately.",
      "Cohort fertility measures that follow one generation.",
      "Age-structure data rather than a single total."
    ]
  },
  {
    slug: "hospital-beds-and-life-expectancy",
    eyebrow: "Hospital beds and life expectancy · 25 joined countries",
    title: "Korea has the most hospital beds here, Switzerland the longest lives",
    description:
      "Korea, Rep. pairs 12.81 beds per 1,000 people with 83.629 years; Switzerland pairs 4.38 beds with 84.407 years. Germany, with 7.55 beds, ends at 80.793.",
    h1: "Do countries with more hospital beds have longer life expectancy?",
    shortAnswer:
      "Not in any consistent way. Of the hospital-beds rows, 25 join to a life-expectancy row and Japan is excluded. Korea, Rep. has the most beds, 12.81 per 1,000 people, with life expectancy of 83.629 years, while Switzerland has 4.38 beds and the highest life expectancy, 84.407 years. Germany has 7.55 beds and 80.793 years, below Spain's 83.888 at 2.91 beds. Ghana has 0.69 beds and 65.695 years, the lowest life expectancy.",
    tableCaption:
      "Hospital beds per 1,000 people and life expectancy at birth, sorted by hospital beds. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by hospital beds, highest first.",
    sections: [
      {
        heading: "The top of the beds column is not the top of the lifespan column",
        paragraphs: [
          "Korea, Rep. records 12.81 beds and 83.629 years, and Germany 7.55 beds and 80.793 years. Switzerland, at 4.38 beds, reaches 84.407 years, the highest in the set, and Italy reaches 83.951 with 3.06 beds.",
          "Spain pairs 2.91 beds with 83.888 years, more than Germany's 80.793 on fewer than half the beds. Israel pairs 3.14 beds with 83.198 years and Ireland 2.96 with 83.01."
        ]
      },
      {
        heading: "The bottom is not ordered either",
        paragraphs: [
          "Ghana's 0.69 beds come with the lowest life expectancy, 65.695 years, but its beds reading ends in 2015 while its life expectancy runs 2017 to 2024.",
          "Indonesia pairs 1.37 beds with 71.288 years, Egypt, Arab Rep. 1.06 with 71.806, and Bangladesh 0.92 with 74.93. Bangladesh has fewer beds than Egypt and a longer expectancy."
        ]
      },
      {
        heading: "What the pair cannot separate",
        paragraphs: [
          "Beds measure inpatient capacity, not doctors, equipment, access or quality. Life expectancy summarises mortality at every age. Countries with more beds may also differ in income, age structure and health spending, and this pair cannot separate those from beds.",
          "The bed figures are also older than the life-expectancy figures in several rows: Australia's beds end in 2016 and Ghana's in 2015, while life expectancy ends in 2024."
        ]
      }
    ],
    caveats: [
      "Of the hospital-beds rows, 25 join to a life-expectancy row and Japan is excluded because the two notes do not join.",
      "The series cover different years: beds from 1985 to 2023 depending on the row, life expectancy from 2017 to 2024.",
      "Beds are inpatient capacity per 1,000 people, not beds in use, staffing or quality.",
      "Life expectancy is a period estimate for one year's mortality, not the lifespan of anyone alive.",
      "No cause is attributed to either series, and the pair cannot show whether beds extend life or longer-lived populations demand more beds.",
      "Both are national averages that hide regional and income differences.",
      "The joined rows are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Hospital beds", meaning: "Inpatient hospital beds per 1,000 people, as reported by the source." },
      { term: "Life expectancy at birth", meaning: "How long a newborn would live if that year's mortality rates, by age, held constant." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own first and latest year." }
    ],
    cannotAnswer: [
      "Whether more beds improve survival, or whether either figure is driven by income.",
      "How bed access differs by region or income inside a country.",
      "What the bed count was in the same years as the life-expectancy readings."
    ],
    wouldChange: [
      "Bed occupancy, staffing and equipment data for the same years.",
      "Age-specific mortality rather than a summary expectancy.",
      "A common window for both series."
    ]
  },
  {
    slug: "electricity-use-and-renewable-share",
    eyebrow: "Electric power use and renewable share · 20 joined countries",
    title: "The lowest electricity user here, Ghana, has a far higher renewable share than Bangladesh",
    description:
      "Ghana pairs 597.896 kWh per person with 34.867 percent renewable output; Bangladesh pairs 632.096 with 1.507. Austria, at 8,050.14 kWh, reaches 79.911 percent.",
    h1: "Does higher electricity use come with a smaller renewable share?",
    shortAnswer:
      "Not in this sample. Of the electricity-use rows, 20 join to a renewable-share row and five are excluded. Austria has 8,050.14 kWh per person and a 79.911 percent renewable share, while Canada has 14,654.64 kWh and 67.016 percent. Israel pairs 7,202.849 kWh with 7.631 percent and Bangladesh 632.096 with 1.507. Ghana, the lowest user at 597.896 kWh, reaches 34.867 percent.",
    tableCaption:
      "Electric power consumption per capita and renewable electricity output share, sorted by electricity use. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by electric power consumption per capita, highest first.",
    sections: [
      {
        heading: "High use does not mean a low share",
        paragraphs: [
          "Finland (15,056.932 kWh, 52.93 percent), Canada (14,654.64, 67.016) and Switzerland (7,111.186, 67.876) combine high use with high shares. Australia pairs 9,794.705 with 26.661 and Belgium 6,963.115 with 23.543.",
          "Austria reaches 79.911 percent at 8,050.14 kWh, the highest share in the set."
        ]
      },
      {
        heading: "Low use does not mean a low share either",
        paragraphs: [
          "Ghana uses 597.896 kWh and reaches 34.867 percent, above India's 19.13 at 1,222.832, Indonesia's 15.461 at 1,611.123 and Bangladesh's 1.507 at 632.096.",
          "Colombia pairs 1,636.48 kWh with 76.198 percent, close to Brazil's 77.375 at 3,138.177."
        ]
      },
      {
        heading: "A generation ratio and a per-person quantity",
        paragraphs: [
          "The renewable figure is renewable generation divided by total generation. Electricity consumption per capita is what the country uses, divided by population. The first is a ratio of output; the second is a quantity consumed, and the two need not move together.",
          "The renewable share covers 2014 to 2021, while electricity use covers 2017 to 2025. The pair columns are several years earlier."
        ]
      }
    ],
    caveats: [
      "Of the electricity-use rows, 20 join to a renewable-share row and five are excluded: Kenya, Korea, Rep., Sri Lanka, Morocco and Mexico.",
      "The renewable share covers 2014 to 2021; electricity use covers 2017 to 2025, so the columns describe different years.",
      "The renewable share is output divided by total generation, so it depends on the denominator as much as on renewable output.",
      "Electric power consumption measures electricity used, which can include imports, and is not the same as generation.",
      "No cause is attributed to either series, and the pair cannot show whether demand or generation changed first.",
      "Both are national averages; a small country with heavy industry can outrank a large one per person.",
      "The joined rows are the countries with notes in both series, not every country."
    ],
    definitions: [
      { term: "Electric power consumption per capita", meaning: "Electricity consumed divided by population, in kilowatt-hours." },
      { term: "Renewable electricity output share", meaning: "Electricity generated from renewable sources divided by total generation, in percent." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether adding renewables raised or lowered total electricity use.",
      "What the generation mix is beyond the renewable share.",
      "Whether the remaining generation is coal, gas, nuclear or hydro."
    ],
    wouldChange: [
      "Total generation in terawatt-hours beside the share.",
      "Generation by source, not only the renewable total.",
      "Both series aligned to the same years."
    ]
  },
  {
    slug: "maternal-mortality-and-health-spending",
    eyebrow: "Maternal mortality and health spending · 24 joined countries",
    title: "Germany spends the most on health here; Israel has the lowest maternal ratio",
    description:
      "Germany pairs 12.267 percent of GDP with 4 maternal deaths per 100,000 births; Israel pairs 7.098 with 2. Ghana pairs 2.947 with 234.",
    h1: "Does higher health spending come with a lower maternal mortality ratio?",
    shortAnswer:
      "Only loosely at the high end, and not at all in the middle. Of the maternal mortality rows, 24 join to a health-spending row and Australia and Indonesia are excluded. Israel spends 7.098 percent of GDP with a ratio of 2 and Japan 10.74 with 3, while Germany spends the most, 12.267, with 4. Ghana spends 2.947 with the highest ratio, 234, and Kenya 4.352 with 149. But Brazil spends 9.731 and records 67, above Argentina's 33 at 10.27 and Canada's 12 at 11.31.",
    tableCaption:
      "Maternal mortality ratio and current health expenditure, sorted by maternal mortality. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the maternal mortality ratio, highest first.",
    sections: [
      {
        heading: "High ratios sit with low spending at the top",
        paragraphs: [
          "Ghana (234 deaths per 100,000 live births, 2.947 percent of GDP), Kenya (149, 4.352), Bangladesh (115, 2.17) and India (80, 3.339) are the four highest ratios, and all four spend less than Brazil's 9.731 percent."
        ]
      },
      {
        heading: "Low ratios are spread across spending levels",
        paragraphs: [
          "Israel (2, 7.098), Japan (3, 10.74) and Spain (3, 9.221) reach the bottom, but so do Belgium (4, 10.804), Denmark (4, 9.388) and Ireland (4, 6.854). Germany spends the most, 12.267, for a ratio of 4.",
          "Brazil is the clearest break: 67 at 9.731 percent, above Argentina's 33 at 10.27 and Canada's 12 at 11.31."
        ]
      },
      {
        heading: "Spending is not the same as care",
        paragraphs: [
          "Current health expenditure includes all health goods and services, public and private. It does not say how much goes to maternal care, how many births are attended by skilled staff, or how deaths are recorded.",
          "The maternal ratio is an estimate per 100,000 live births, and both series are national averages from different windows."
        ]
      }
    ],
    caveats: [
      "Of the maternal mortality rows, 24 join to a health-spending row and Australia and Indonesia are excluded.",
      "Maternal ratios cover 2016 to 2023; health spending covers 2016 to 2024 depending on the row, with several countries on 2017 to 2024.",
      "Health spending is a share of GDP, not spending on maternal care, and it includes private and public outlays.",
      "Maternal deaths are estimated and can be miscounted where registration is incomplete.",
      "No cause is attributed to either series, and the pair cannot show whether spending lowers mortality or income raises both.",
      "A ratio per live birth says nothing about the number of deaths or about mothers who survive.",
      "The joined rows are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Maternal mortality ratio", meaning: "Estimated maternal deaths for every 100,000 live births in a period." },
      { term: "Current health expenditure", meaning: "All health goods and services consumed, as a share of GDP, from public and private sources." },
      { term: "Joined row", meaning: "A country in both series. Each pair column keeps its own first and latest year." }
    ],
    cannotAnswer: [
      "Whether more health spending reduces maternal deaths.",
      "How much of health spending reaches maternal care.",
      "Why Brazil's ratio is higher than Argentina's despite lower spending."
    ],
    wouldChange: [
      "Maternal health spending separated from total health spending.",
      "Skilled birth attendance and facility delivery rates.",
      "Better death registration data."
    ]
  },
  {
    slug: "urban-share-and-aging",
    eyebrow: "Urban share and older population · 23 joined countries",
    title: "Argentina is the most urban country here, yet its older-population share is less than half of Japan's",
    description:
      "Argentina pairs 92.352 percent urban with 12.634 percent older population; Japan pairs 92.3 with 29.994. Italy reaches 25.098 with 69.681 urban.",
    h1: "Does a more urban population mean an older population?",
    shortAnswer:
      "No clear pattern appears. Of the urban rows, 23 join to an older-population row and Egypt, Arab Rep. and France are excluded. Argentina is the most urban at 92.352 percent but only 12.634 percent of its population is at or above the old-age cutoff, while Japan is 92.3 percent urban with 29.994 percent, the highest share. Italy is 69.681 percent urban with 25.098 percent, and Ghana is 58.925 percent urban with 3.788 percent.",
    tableCaption:
      "Urban population share and older-population share, sorted by urban share. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by urban population share, highest first.",
    sections: [
      {
        heading: "The top of the urban column splits",
        paragraphs: [
          "Argentina (92.352 percent urban, 12.634 percent older) and Japan (92.3, 29.994) are within a fraction of a point on urbanization and far apart on aging. Israel (91.578, 12.692) and Chile (89.177, 14.59) sit near Argentina, while Denmark (88.846, 21.119) and Belgium (87.673, 20.961) sit closer to Japan."
        ]
      },
      {
        heading: "Lower urbanization does not mean younger",
        paragraphs: [
          "Italy is 69.681 percent urban with 25.098 percent older, second only to Japan. Finland is 74.525 percent urban with 24.202, and Austria 69.715 with 21.095. Ghana, at 58.925 percent urban, has the lowest older share, 3.788, while Indonesia has a similar urban share, 59.393, and roughly twice the older share, 7.543.",
          "Bangladesh is the least urban, 33.24 percent, with 6.668 percent older."
        ]
      },
      {
        heading: "Different histories produce different mixes",
        paragraphs: [
          "Urbanization is a population distribution, while the older share reflects births, deaths and migration over decades. A country can urbanize while its population ages, as Japan and Italy did, or urbanize at a younger age structure, as Argentina shows.",
          "Not every row moves together: Israel's urban share edged down from 91.646 to 91.578 while its older share rose from 11.701 to 12.692, and Switzerland's urban share rose from 79.292 to 85.727 while its older share went from 18.388 to 20.432."
        ]
      }
    ],
    caveats: [
      "Of the urban rows, 23 join to an older-population row and Egypt, Arab Rep. and France are excluded.",
      "Both series cover 2018 to 2025 for every joined row.",
      "Urban is defined by each national authority, so a place counted as urban in one country may not be in another.",
      "The older share is residents at or above the source's old-age cutoff divided by the total population.",
      "No cause is attributed to either series, and the pair cannot show whether urbanization ages a population or the reverse.",
      "Migration changes both columns, since rural-to-urban and cross-border movers shift the shares.",
      "The joined rows are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "Urban population share", meaning: "The fraction of residents in places the national authority counts as urban." },
      { term: "Older-population share", meaning: "The share of residents at or above the source's old-age cutoff, in percent." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether living in cities accelerates aging or an older population urbanizes faster.",
      "How many older people live in rural areas of each country.",
      "What migration contributed to either share."
    ],
    wouldChange: [
      "Age-specific urban and rural population counts.",
      "Migration data, internal and cross-border.",
      "A single definition of urban across countries."
    ]
  },
  {
    slug: "dpt-coverage-and-gdp-per-capita",
    eyebrow: "DPT immunization and GDP per capita · 45 joined countries",
    title: "Uganda records 91 percent DPT coverage on USD 1,206 per person; Ireland 92 on USD 131,592",
    description:
      "Nigeria has the lowest coverage, 67 percent, with USD 1,224.254 per person; Japan has 99 with USD 35,951.045. Indonesia is excluded.",
    h1: "Do richer countries immunize more children against DPT?",
    shortAnswer:
      "Not in any consistent way. Of the DPT rows, 45 join to a GDP-per-capita row and Indonesia is excluded. Uganda records 91 percent coverage at USD 1,206.304 per person, while Ireland records 92 percent at USD 131,592.462. Nigeria has the lowest coverage, 67 percent, at USD 1,224.254, and Japan and Turkiye reach 99 percent at USD 35,951.045 and USD 18,599.442. Bangladesh, at USD 2,597.343, reaches 97 percent, the same as Norway at USD 94,594.193.",
    tableCaption:
      "DPT immunization coverage and GDP per capita, sorted by DPT coverage. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by DPT coverage, highest first.",
    sections: [
      {
        heading: "Near-universal coverage at very different incomes",
        paragraphs: [
          "Japan (99 percent, USD 35,951.045) and Turkiye (99, USD 18,599.442) lead. Belgium, Bangladesh, Egypt, Korea, Rep., Sri Lanka, Norway, Saudi Arabia, Singapore and Viet Nam all sit at 97 percent, with GDP from USD 2,597.343 in Bangladesh to USD 98,813.979 in Singapore.",
          "Switzerland covers 96 percent at USD 114,769.012, close to Bangladesh's 97 at USD 2,597.343."
        ]
      },
      {
        heading: "The low end is not only the poorest",
        paragraphs: [
          "Nigeria is lowest at 67 percent with USD 1,224.254, and the Philippines pairs 71 with USD 4,170.724. South Africa records 74 at USD 6,597.715, Argentina 75 at USD 14,898.089 and Mexico 78 at USD 13,889.234.",
          "Austria, at USD 62,930.035, reaches 85 percent, below Kenya's 91 at USD 2,362.861. Uganda reaches 91 percent at USD 1,206.304, the lowest GDP in the set."
        ]
      },
      {
        heading: "Coverage is a share, GDP an average",
        paragraphs: [
          "DPT coverage is the share of the target child population that received the doses counted. GDP per capita is total output divided by everyone. A country can raise coverage at any income level, and the two columns need not move together.",
          "The DPT windows run 2017 to 2024 and GDP 2018 to 2025, so the pair columns are one year apart."
        ]
      }
    ],
    caveats: [
      "Of the DPT rows, 45 join to a GDP-per-capita row and Indonesia is excluded.",
      "DPT coverage covers 2017 to 2024; GDP per capita covers 2018 to 2025.",
      "DPT coverage is an estimated share of the target population, not a count of children, and survey and administrative estimates can differ.",
      "GDP per capita is in current US dollars and is not adjusted for purchasing power.",
      "No cause is attributed to either series, and the pair cannot show whether income raises coverage or coverage raises income.",
      "Coverage says nothing about timeliness, dropout between doses, or vaccine quality.",
      "The joined rows are those with notes in both series, not every country."
    ],
    definitions: [
      { term: "DPT immunization coverage", meaning: "The estimated share of the target population that received the DPT doses counted." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Joined row", meaning: "A country present in both series. Each pair column keeps its own years." }
    ],
    cannotAnswer: [
      "Whether higher income causes higher coverage.",
      "How many children are unvaccinated in absolute terms.",
      "Why Austria and Germany cover fewer children than Kenya and Uganda at much higher incomes."
    ],
    wouldChange: [
      "Child counts alongside the coverage share.",
      "Purchasing-power-adjusted GDP.",
      "Dose-by-dose coverage and dropout data."
    ]
  },
  {
    slug: "extreme-poverty-and-life-expectancy",
    eyebrow: "Extreme poverty and life expectancy · 33 joined countries",
    title: "Extreme poverty and life expectancy: the ends of the table agree, the middle does not",
    description:
      "Nigeria pairs the highest poverty rate, 41.8 percent, with the lowest life expectancy, 54.635 years. Sweden pairs 0.8 percent with 84.063 years, while Germany at 0.7 percent reaches only 80.793.",
    h1: "Do countries with less extreme poverty live longer?",
    shortAnswer:
      "At the extremes yes, in the middle no. Of the 34 poverty rows, 33 join to a life-expectancy row and Japan is excluded. Nigeria has the highest latest poverty rate, 41.8 percent, and the lowest life expectancy, 54.635 years, while South Africa at 17.4 percent reaches 66.312. But Sweden, at 0.8 percent poverty, records 84.063 years against Germany's 80.793 at 0.7 percent, and the United States at 1.1 percent reaches 78.89. Two indicators moving together in one cross-section cannot show which causes which.",
    tableCaption:
      "Extreme poverty headcount and life expectancy at birth, sorted by the latest poverty rate. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the latest poverty rate, highest first.",
    sections: [
      {
        heading: "Where the two columns agree",
        paragraphs: [
          "The top of the poverty column is also the bottom of the life-expectancy column. Nigeria ends at 41.8 percent and 54.635 years, South Africa at 17.4 percent and 66.312, and the Philippines at 5.3 percent and 69.946. The three lowest life expectancies in the joined set belong to these rows.",
          "India pairs a fall from 50.9 percent in 1983 to 2.6 in 2023 with a rise from 70.068 to 72.235 years, and China goes from 2.9 to 0 percent with life expectancy up from 77.235 to 78.017."
        ]
      },
      {
        heading: "Where the order breaks",
        paragraphs: [
          "Sweden records 0.8 percent poverty, higher than Germany's 0.7, and 84.063 years, more than three years above Germany's 80.793. Thailand reaches 0 percent poverty but 76.564 years, below Turkiye's 77.421 at 0.2 percent and Poland's 78.41 at 0.2.",
          "The United States ends at 1.1 percent with 78.89 years, below Spain's 83.888 at 0.8 percent, and Finland at 0.2 percent reaches 82.337."
        ]
      },
      {
        heading: "Two clocks and two units",
        paragraphs: [
          "The poverty column spans first years from 1983 to 2022, while life expectancy spans 2017 to 2024 for every row. A poverty change can cover four decades and a life-expectancy change seven years, so the two columns describe different periods even when they sit on the same table row.",
          "Poverty is a share of people below a line; life expectancy is an average of years. Neither is a measure of the other, and the joined set is the countries with notes in both series, not the world."
        ]
      }
    ],
    caveats: [
      "Of the 34 poverty rows, 33 join to a life-expectancy row and Japan is excluded because no life-expectancy note joins it.",
      "The poverty windows start between 1983 and 2022; the life-expectancy columns run 2017 to 2024 for every row.",
      "Poverty is a headcount share below USD 3.00 a day, so it ignores how far below the line people are.",
      "Life expectancy is a period estimate for one year, not the lifespan of anyone alive.",
      "No cause is attributed to either series, and the pair cannot show whether poverty shortens lives or early deaths push families into poverty.",
      "Values are rounded: a 0.000 poverty reading means a rounded zero, and small differences of a tenth of a year in life expectancy can sit within revision noise.",
      "Both are national averages that hide regional, age and income differences, and the 33 rows are a sample, not the world."
    ],
    definitions: [
      { term: "Extreme poverty headcount", meaning: "The percentage of residents whose daily consumption falls below USD 3.00, as the World Bank reports it." },
      { term: "Life expectancy at birth", meaning: "The average years a newborn would live under the mortality rates recorded in one year." },
      { term: "Joined row", meaning: "A country present in both series, so the two columns describe the same place." }
    ],
    cannotAnswer: [
      "Whether poverty causes shorter lives, whether early deaths cause poverty, or both.",
      "How many years of life a given change in poverty is associated with across countries.",
      "Whether the pattern holds for people within a country rather than between national averages."
    ],
    wouldChange: [
      "Poverty measured at a different line, or as a gap rather than a headcount.",
      "Age-specific mortality data that shows who dies earlier in high-poverty countries.",
      "Both series aligned to the same calendar years."
    ]
  },
  {
    slug: "inflation-and-gdp-per-capita",
    eyebrow: "Consumer price inflation and GDP per capita · 26 joined countries",
    title: "Inflation and GDP per capita: the highest inflation sits with low income, but nominal dollars blur the link",
    description:
      "Ghana records 14.205 percent inflation with USD 3,257.159 per person; Switzerland 0.154 percent with USD 114,769.012. Japan's inflation rose while its GDP per capita fell.",
    h1: "Does higher inflation come with lower GDP per capita?",
    shortAnswer:
      "Not as a clean inverse in this sample. All 26 inflation rows join to a GDP-per-capita row and none is excluded. Ghana has the highest latest inflation, 14.205 percent, at USD 3,257.159 per person, and Egypt follows at 14.073 percent and USD 3,085.807. Yet Japan ends at 3.172 percent with USD 35,951.045, below Spain's USD 38,627.247 at 2.673, and Sri Lanka records -4.764 percent, the only deflation, at USD 5,002.079. One cross-section cannot show which way any link runs.",
    tableCaption:
      "Consumer price inflation and GDP per capita, sorted by the latest inflation rate. Both columns use 2018 to 2025 for every row.",
    sortLabel: "Sorted by the latest inflation rate, highest first.",
    sections: [
      {
        heading: "The high-inflation end is also the low-income end",
        paragraphs: [
          "The top four rows are Ghana (14.205 percent, USD 3,257.159), Egypt (14.073, USD 3,085.807), Bangladesh (8.769, USD 2,597.343) and Colombia (5.142, USD 8,561.621). Ghana and Egypt, the two highest readings, are also among the lowest GDP figures in the set.",
          "Ghana's inflation rose from 7.809 to 14.205 while its GDP per capita went from USD 2,195.322 to 3,257.159, so both climbed."
        ]
      },
      {
        heading: "The low-inflation end is not one income level",
        paragraphs: [
          "Switzerland ends at 0.154 percent with USD 114,769.012, the highest GDP in the set, but China sits at 0.06 percent with USD 13,861.97 and Finland at 0.333 with USD 56,148.581. Sri Lanka's -4.764 comes with USD 5,002.079.",
          "Japan is the row that moves against a simple price story: inflation rose from 0.989 to 3.172 percent while GDP per capita fell from USD 40,645.478 to 35,951.045."
        ]
      },
      {
        heading: "Current dollars already contain prices",
        paragraphs: [
          "Consumer price inflation tracks a household basket, while GDP per capita in current US dollars is converted at market exchange rates and reflects the GDP deflator, a different price measure. A country can post high inflation and higher nominal income in the same window, as Ghana does here.",
          "Inflation is a rate of change and GDP per capita is a level. Two indicators moving together in one cross-section say nothing about which causes which."
        ]
      }
    ],
    caveats: [
      "All 26 inflation rows join to a GDP-per-capita row; none is excluded.",
      "Both columns cover 2018 to 2025 for every row, but inflation is a yearly rate and GDP per capita is a level.",
      "GDP per capita is in current US dollars, so it reflects prices and exchange rates, not only output.",
      "Consumer price inflation is an average basket, and the GDP deflator that underlies nominal GDP is a different price measure.",
      "No cause is attributed to either series, and the pair cannot show whether inflation erodes income, income drives prices, or neither.",
      "A single latest year can be atypical: Sri Lanka's -4.764 and Ghana's 14.205 are one-year readings.",
      "National averages hide regional and household differences, and the 26 rows are a sample, not the world."
    ],
    definitions: [
      { term: "Consumer price inflation", meaning: "The annual percentage change in the price of a representative basket of goods and services." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Nominal figure", meaning: "A value in current dollars, not adjusted for price changes." }
    ],
    cannotAnswer: [
      "Whether inflation reduces GDP per capita, whether faster growth raises prices, or neither.",
      "How inflation affects wages or purchasing power in each country.",
      "What the relationship looks like over a longer window than 2018 to 2025."
    ],
    wouldChange: [
      "GDP per capita at purchasing power parity or in constant dollars.",
      "A longer series covering the 2022 inflation spike for all countries.",
      "Household-level income and price data instead of national averages."
    ]
  },
  {
    slug: "renewable-share-and-energy-use",
    eyebrow: "Renewable electricity and energy use · 25 joined countries",
    title: "Renewable share and energy use: Austria leads on renewables, Canada on consumption",
    description:
      "Austria pairs a 79.911 percent renewable share with 3,294.053 kg of oil equivalent per person; Canada pairs 67.016 percent with 7,119.377. Bangladesh is lowest on both.",
    h1: "Do countries that use more energy get a smaller share from renewables?",
    shortAnswer:
      "Not in this sample. All 25 renewable rows join to an energy-use row and none is excluded. Austria has the highest latest renewable share, 79.911 percent, at 3,294.053 kg of oil equivalent per person, while Canada uses the most energy, 7,119.377, with a 67.016 percent share. Bangladesh records both the lowest share, 1.507, and the lowest energy use, 288.333. Denmark reaches 78.959 percent at 2,492.572 and Ghana 34.867 at 394.919. Two indicators in one cross-section cannot show which causes which.",
    tableCaption:
      "Renewable electricity output share and energy use per capita, sorted by the latest renewable share. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the latest renewable share, highest first.",
    sections: [
      {
        heading: "The top of the renewable column",
        paragraphs: [
          "Austria (79.911 percent, 3,294.053 kg of oil equivalent), Denmark (78.959, 2,492.572) and Brazil (77.375, 1,528.219) lead the share column, with Colombia (76.198, 843.883) and Switzerland (67.876, 2,482.975) close behind. Energy use across these rows runs from 843.883 to 3,294.053.",
          "Denmark added the most share in the set, from 55.878 to 78.959, while its energy use fell from 2,896.554 to 2,492.572."
        ]
      },
      {
        heading: "The bottom is more consistent",
        paragraphs: [
          "Bangladesh is lowest on both columns, 1.507 percent and 288.333 kg. Ghana, at 34.867 percent, uses 394.919, and Egypt at 12.196 uses 883.226.",
          "The middle is where the order breaks. Japan records 21.101 percent at 3,004.227, more energy than Germany's 2,874.383 but a much smaller share than Germany's 39.832; China, at 2,946.807, reaches 28.428. Ghana moves the other way, its share falling from 64.901 to 34.867 while energy use rose from 351.121 to 394.919."
        ]
      },
      {
        heading: "Share, not total",
        paragraphs: [
          "The renewable figure is renewable generation divided by total generation, so the denominator matters. A country can add renewable output and still see its share fall if total demand grows faster or if hydro output drops in a dry year.",
          "Energy use per capita is a consumption total in kg of oil equivalent covering all fuels, not only electricity. The two columns describe different parts of the energy system, and their years differ: the share ends in 2021, energy use in 2024."
        ]
      }
    ],
    caveats: [
      "All 25 renewable rows join to an energy-use row; none is excluded.",
      "The renewable share covers 2014 to 2021 and energy use covers 2017 to 2024, so the columns end three years apart.",
      "The renewable share applies to electricity only, while energy use covers all fuels.",
      "The share depends on total generation, so a demand surge or a weak hydro year can lower it without any fall in renewable output.",
      "No cause is attributed to either series, and the pair cannot show whether more energy use displaces renewables or the reverse.",
      "Both are national aggregates that hide differences between households and sectors.",
      "The 25 countries are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Renewable electricity output share", meaning: "Renewable generation divided by total generation, in percent." },
      { term: "Energy use per capita", meaning: "Primary energy consumed per person, in kilograms of oil equivalent, including all fuels." },
      { term: "Denominator effect", meaning: "A fall in the share caused by growth in total generation rather than by a fall in renewable output." }
    ],
    cannotAnswer: [
      "Whether higher energy use makes renewables a smaller share, or the reverse.",
      "How much renewable output each country actually generated, since only the share is shown.",
      "Whether a country's energy is clean or comes mostly from fossil fuels."
    ],
    wouldChange: [
      "Renewable output in absolute terms alongside the share.",
      "Energy use split by fuel and by sector.",
      "Both series aligned to the same years."
    ]
  },
  {
    slug: "labour-force-participation-and-population",
    eyebrow: "Labour force participation and population · 24 joined countries",
    title: "Labour force participation and population: the two largest countries sit far apart",
    description:
      "India pairs 1,463.866 million people with 55.658 percent participation; China pairs 1,406.585 million with 64.551. Egypt has the lowest participation, 44.568, on 118.366 million.",
    h1: "Does a larger population come with higher labour force participation?",
    shortAnswer:
      "No clear order. Of 25 labour rows, 24 join to a population row and Germany is excluded. India, the largest at 1,463.866 million, records 55.658 percent participation, while China at 1,406.585 million records 64.551. Indonesia, at 285.721 million, has the highest participation, 67.965, and Egypt the lowest, 44.568, at 118.366 million. Ireland, the smallest joined population at 5.484 million, sits at 64.844. Two indicators in one cross-section cannot show which drives which.",
    tableCaption:
      "Labour force participation and population, sorted by the latest participation rate. Both columns use 2018 to 2025.",
    sortLabel: "Sorted by the latest participation rate, highest first.",
    sections: [
      {
        heading: "Large populations, different shares",
        paragraphs: [
          "India (1,463.866 million, 55.658 percent) and China (1,406.585, 64.551) are the two biggest and sit far apart in participation. Egypt (118.366, 44.568) is the lowest share, and Indonesia (285.721, 67.965) the highest.",
          "Size does not order the column: Japan (123.367, 63.448), Brazil (212.812, 63.139) and Bangladesh (175.687, 58.796) are a fraction of India's population, with Japan and Brazil above India's share."
        ]
      },
      {
        heading: "Direction is split",
        paragraphs: [
          "Twelve rows rose and twelve fell between 2018 and 2025. Switzerland started highest at 68.575 and fell to 66.747, while Indonesia rose from 67.652 to 67.965. Ghana fell from 65.282 to 58.524, the largest drop in points.",
          "Japan's participation rose from 61.446 to 63.448 while its population fell from 126.811 to 123.367 million; Italy's slipped from 49.621 to 49.302 while its population also fell, from 59.877 to 58.916."
        ]
      },
      {
        heading: "A share against a count",
        paragraphs: [
          "Participation is the share of the working-age population in the labour force, so it is already a ratio. Population is a headcount in millions. A large country can have a small share and a small country a large one, and neither column measures the number of workers.",
          "Both series cover 2018 to 2025 for every joined row, so here the years do line up."
        ]
      }
    ],
    caveats: [
      "Of 25 labour-force rows, 24 join to a population row and Germany is excluded because no population note joins it.",
      "Both columns cover 2018 to 2025 for every joined row.",
      "Participation is a share of the working-age population, not of everyone, and the working-age cutoff is set by the source.",
      "Population is a mid-year estimate in millions and is revised after censuses.",
      "No cause is attributed to either series, and the pair cannot show whether population size changes participation or the reverse.",
      "Twelve rows rose and twelve fell, so the latest snapshot hides opposite movements.",
      "National averages hide age structure and migration, and the 24 rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Labour force participation rate", meaning: "The share of the working-age population that is employed or actively looking for work." },
      { term: "Population", meaning: "The total number of residents, in millions, as estimated for the year." },
      { term: "Working-age population", meaning: "Residents above the source's minimum age, the base of the participation rate." }
    ],
    cannotAnswer: [
      "Whether a bigger population raises or lowers participation.",
      "How many people actually work in each country, since the share ignores the size of the base.",
      "Whether the twelve falls reflect fewer jobs, an aging population, or people leaving the labour force."
    ],
    wouldChange: [
      "Labour force counts alongside the participation share.",
      "Age-specific participation rates.",
      "A longer window that covers a full business cycle."
    ]
  },
  {
    slug: "exports-and-gdp-per-capita",
    eyebrow: "Exports and GDP per capita · 39 joined countries",
    title: "Exports and GDP per capita: similar export totals, very different incomes",
    description:
      "France exports USD 1.124 trillion at USD 48,985.731 per person; Singapore USD 1.074 trillion at USD 98,813.979. Uganda is smallest on both, USD 0.013 trillion and USD 1,206.304.",
    h1: "Do countries that export more have higher GDP per capita?",
    shortAnswer:
      "Only loosely. Of the export rows, 39 join to a GDP-per-capita row and Indonesia is excluded. France has the largest exports, USD 1.124 trillion, at USD 48,985.731 per person, but the Netherlands exports USD 1.075 trillion at USD 73,683.917 and Singapore USD 1.074 trillion at USD 98,813.979. Ireland reaches the highest GDP, USD 131,592.462, on USD 1.011 trillion. Uganda is lowest on both, USD 0.013 trillion and USD 1,206.304. Export totals scale with country size, so the ranking cannot be read as export intensity.",
    tableCaption:
      "Exports and GDP per capita, sorted by the latest export total. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the latest export total, highest first.",
    sections: [
      {
        heading: "The top of the export column is not the top of the income column",
        paragraphs: [
          "France (USD 1.124 trillion, USD 48,985.731), the Netherlands (1.075, 73,683.917) and Singapore (1.074, 98,813.979) have almost the same export total but very different GDP per capita.",
          "Ireland (1.011, 131,592.462) has the highest income with fewer exports than France, while Korea, Rep. exports USD 0.857 trillion at USD 36,226.966 and Switzerland USD 0.815 trillion at USD 114,769.012."
        ]
      },
      {
        heading: "The bottom is more ordered",
        paragraphs: [
          "Uganda (0.013, 1,206.304), Tanzania (0.017, 1,318.819) and Kenya (0.021, 2,362.861) are the three smallest exporters and among the lowest incomes.",
          "But Pakistan exports USD 0.041 trillion at USD 1,595.909, less than Bangladesh's USD 0.051 trillion at USD 2,597.343, and both sit far below Ireland."
        ]
      },
      {
        heading: "Totals, not intensity",
        paragraphs: [
          "Exports are a national total in current US dollars, so a larger economy exports more almost by construction. They are not exports per person or as a share of GDP.",
          "Every one of the 39 joined rows rose in current-dollar exports between its first and latest year. That is partly prices and exchange rates, not only volume. One row, Ghana, covers 2017 to 2024 for exports while its GDP pair covers 2018 to 2025; every other joined row uses 2018 to 2025."
        ]
      }
    ],
    caveats: [
      "Of the export rows, 39 join to a GDP-per-capita row and Indonesia is excluded because no GDP note joins it.",
      "Export totals cover 2018 to 2025 for every row except Ghana; its exports run 2017 to 2024 while its GDP pair runs 2018 to 2025.",
      "Exports are a national total in current US dollars, not per person and not a share of GDP.",
      "Current-dollar totals include price and exchange-rate effects, so a rise is not necessarily more volume.",
      "No cause is attributed to either series, and the pair cannot show whether exports raise income or richer countries export more.",
      "Goods and services are counted differently across national statistics.",
      "The 39 rows are countries with notes in both series, not the world."
    ],
    definitions: [
      { term: "Exports", meaning: "The value of goods and services sold abroad, in current US dollars." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Export intensity", meaning: "Exports relative to the size of the economy, which this table does not show." }
    ],
    cannotAnswer: [
      "Whether exporting more raises GDP per capita or the reverse.",
      "How much of each export total is goods rather than services.",
      "Whether a country's exports are concentrated in a few products or spread widely."
    ],
    wouldChange: [
      "Exports as a share of GDP or per person.",
      "Constant-dollar trade values that remove price effects.",
      "Product-level export data."
    ]
  },
  {
    slug: "household-consumption-and-unemployment",
    eyebrow: "Household consumption and unemployment · 23 joined countries",
    title: "Household consumption and unemployment: Switzerland spends the most, Finland has the highest jobless rate",
    description:
      "Switzerland pairs USD 46,013.003 of household consumption per person with 4.873 percent unemployment; Finland pairs USD 23,216.229 with 9.461. Bangladesh is lowest on spending, USD 1,391.775.",
    h1: "Does higher household consumption per capita come with lower unemployment?",
    shortAnswer:
      "No consistent trade-off in this sample. Of 26 consumption rows, 23 join to an unemployment row and Spain, France and Indonesia are excluded. Switzerland has the highest consumption, USD 46,013.003, at 4.873 percent unemployment, while Finland has 9.461 percent at USD 23,216.229. Brazil pairs USD 6,275.901 with 5.97 percent, below Finland's rate at much lower spending, and Bangladesh, the lowest at USD 1,391.775, records 3.778 percent. Two indicators in one cross-section cannot show which drives which.",
    tableCaption:
      "Household consumption per capita and unemployment, sorted by the latest consumption figure. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the latest household consumption per capita, highest first.",
    sections: [
      {
        heading: "High spending, middling joblessness",
        paragraphs: [
          "Switzerland (46,013.003, 4.873), Australia (33,633.916, 4.09), the United Kingdom (29,689.124, 4.746) and Denmark (27,336.259, 5.529) lead the spending column with unemployment between 4.09 and 5.529. Canada (26,971.983, 6.907) has higher joblessness than all four.",
          "Ireland records 24,485.607 at 4.632 and Germany 24,107.985 at 3.711, close in spending but apart in unemployment."
        ]
      },
      {
        heading: "The low-spending end",
        paragraphs: [
          "Bangladesh (1,391.775, 3.778), Kenya (1,412.627, 5.449), India (1,502.64, 4.219) and Ghana (1,728.423, 2.979) have the least spending, with unemployment from 2.979 to 5.449. Their rates overlap with rich countries' rates.",
          "Brazil records USD 6,275.901 at 5.97 percent after unemployment fell from 12.329, and Italy USD 19,965.427 at 6.391 after a fall from 10.538."
        ]
      },
      {
        heading: "Two different populations",
        paragraphs: [
          "Consumption per capita is an average over all residents; unemployment is a share of the labour force. A country with many children, retirees or people outside the labour force can show low consumption per head with low unemployment, and the reverse.",
          "Consumption is in current US dollars and covers 2018 to 2025 for most rows; Japan, China and Ghana end in 2024 for consumption while unemployment runs to 2025."
        ]
      }
    ],
    caveats: [
      "Of 26 consumption-per-capita rows, 23 join to an unemployment row and Spain, France and Indonesia are excluded.",
      "Consumption covers 2018 to 2025 for most rows; Japan, China and Ghana end in 2024, while unemployment runs 2018 to 2025 for every row.",
      "Household consumption per capita is an average over all residents, in current US dollars.",
      "Unemployment counts only people actively seeking work and ignores underemployment and people outside the labour force.",
      "No cause is attributed to either series, and the pair cannot show whether spending supports jobs or joblessness cuts spending.",
      "Both are national averages, and the consumption figure includes imputed rents and services differently across countries.",
      "The 23 joined rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Household consumption per capita", meaning: "Household final consumption expenditure divided by population, in current US dollars." },
      { term: "Unemployment rate", meaning: "The share of the labour force without work and actively seeking it, as modelled by the ILO." },
      { term: "Labour force", meaning: "People who are employed or actively looking for work, the denominator of the unemployment rate." }
    ],
    cannotAnswer: [
      "Whether lower unemployment raises consumption or higher consumption lowers unemployment.",
      "How much of the consumption figure comes from housing, food or services.",
      "Whether the same households carry both the spending and the joblessness."
    ],
    wouldChange: [
      "Median household consumption rather than a per-capita average.",
      "Underemployment and labour-force exit alongside the unemployment rate.",
      "Purchasing-power-adjusted consumption."
    ]
  },
  {
    slug: "hospital-beds-and-aging",
    eyebrow: "Hospital beds and older population · 23 joined countries",
    title: "Hospital beds and aging: Korea has the most beds, Japan the oldest population, Italy neither",
    description:
      "Korea, Rep. pairs 12.81 beds per 1,000 people with a 20.33 percent older share; Japan pairs 12.59 with 29.994. Italy has 25.098 percent older at 3.06 beds.",
    h1: "Do older populations come with more hospital beds?",
    shortAnswer:
      "Not in this sample. Of 26 hospital-bed rows, 23 join to an older-population row and Egypt, France and Sri Lanka are excluded. Korea, Rep. has the most beds, 12.81 per 1,000 people, with a 20.33 percent older share, while Japan has the oldest population, 29.994 percent, at 12.59 beds. Italy, at 25.098 percent older, records 3.06 beds, and Finland at 24.202 percent records 2.61. Ghana is lowest on both, 0.69 beds and 3.788 percent older. Two indicators in one cross-section say nothing about which causes which.",
    tableCaption:
      "Hospital beds and older-population share, sorted by the latest bed count. The bed series ends years before the older share for several rows.",
    sortLabel: "Sorted by the latest bed count, highest first.",
    sections: [
      {
        heading: "The top of the bed column",
        paragraphs: [
          "Korea, Rep. (12.81, 20.33), Japan (12.59, 29.994) and Germany (7.55, 23.703) lead beds. Japan has the oldest population and Korea the most beds, but they are close on beds despite being far apart on age.",
          "Austria (6.7, 21.095), China (5.63, 14.911) and Belgium (5.42, 20.961) follow. China records more beds than Italy at 3.06 while its older share, 14.911, is far below Italy's 25.098."
        ]
      },
      {
        heading: "Older does not mean more beds",
        paragraphs: [
          "Italy (25.098, 3.06), Finland (24.202, 2.61), Spain (21.642, 2.91) and Denmark (21.119, 2.43) are among the oldest and have fewer beds than China (14.911, 5.63) and Argentina (12.634, 3.36). Chile pairs 14.59 percent older with 1.94 beds.",
          "Switzerland pairs 20.432 percent older with 4.38 beds, below Korea's 12.81 at 20.33, nearly the same age share."
        ]
      },
      {
        heading: "Windows that barely overlap",
        paragraphs: [
          "Bed counts are old for some rows: Ghana's run from 1985 to 2015, Australia's from 2009 to 2016, and Brazil's from 2014 to 2021. The older share runs 2018 to 2025 for every row. For Ghana the bed series starts in 1985, three decades before the older share's 2018 reading.",
          "A country can add beds and age at the same time, and the table cannot tell which happened first."
        ]
      }
    ],
    caveats: [
      "Of 26 hospital-bed rows, 23 join to an older-population row and Egypt, France and Sri Lanka are excluded.",
      "Bed counts end between 2015 and 2023 for most rows; Ghana's end in 2015 and Australia's in 2016. The older share covers 2018 to 2025.",
      "Hospital beds are a count per 1,000 people and say nothing about occupancy, staffing or quality.",
      "The older share is a stock shaped by decades of births, deaths and migration.",
      "No cause is attributed to either series, and the pair cannot show whether aging drives bed capacity or the reverse.",
      "Nine rows rose in beds and 14 fell, so the direction is not uniform.",
      "The 23 joined rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Hospital beds", meaning: "Inpatient beds available in hospitals per 1,000 people, including beds in general and specialized facilities." },
      { term: "Older-population share", meaning: "The percentage of residents at or above the source's old-age cutoff." },
      { term: "Bed capacity", meaning: "The number of beds, which is not the same as the number staffed or available on a given day." }
    ],
    cannotAnswer: [
      "Whether an older population needs more beds or more beds attract older patients.",
      "How many beds are occupied, staffed or usable in each country.",
      "Whether long-term care substitutes for hospital beds."
    ],
    wouldChange: [
      "Bed occupancy and staffing data.",
      "Age-specific hospital use.",
      "Recent bed counts for every country aligned to the older share's years."
    ]
  },
  {
    slug: "electricity-access-and-gdp-per-capita",
    eyebrow: "Electricity access and GDP per capita · 24 joined countries",
    title: "Electricity access and GDP per capita: access is at 100 percent in most of this set, so income cannot order it",
    description:
      "Eighteen rows show no change in access, all at 100 percent except Brazil, from Egypt at USD 3,085.807 to Ireland at USD 131,592.462. Ghana ends lowest at 91.9 percent, with USD 3,257.159.",
    h1: "Does higher GDP per capita come with wider electricity access?",
    shortAnswer:
      "Hardly in this sample, because access is saturated. Of 25 access rows, 24 join to a GDP-per-capita row and Indonesia is excluded. Eighteen rows show no change, all at 100 percent except Brazil at 99.8, spanning Egypt at USD 3,085.807 and Ireland at USD 131,592.462. Ghana ends lowest at 91.9 percent with USD 3,257.159, Bangladesh 99.5 with USD 2,597.343, and Argentina fell from 100 to 98.4 while its GDP reached USD 14,898.089. Two indicators in one cross-section cannot show which causes which.",
    tableCaption:
      "Electricity access and GDP per capita, sorted by the latest access share. Most rows sit at the 100 percent ceiling.",
    sortLabel: "Sorted by the latest access share, highest first.",
    sections: [
      {
        heading: "A ceiling with little variation",
        paragraphs: [
          "Eighteen rows show no change, all at 100 percent except Brazil at 99.8, including Egypt (USD 3,085.807), China (13,861.97), Japan (35,951.045), Denmark (76,970.154), Switzerland (114,769.012) and Ireland (131,592.462). At 100 percent the access column cannot rank them, so any income pattern comes from the rows below the ceiling."
        ]
      },
      {
        heading: "The rows below 100",
        paragraphs: [
          "Ghana is lowest, 91.9, up from 79, with USD 3,257.159. India ends at 99.9 from 91.8 with USD 2,702.48; Bangladesh 99.5 from 88 with USD 2,597.343; Brazil 99.8, unchanged, with USD 10,713.286; Colombia 98.9 from 98.5 with USD 8,561.621.",
          "Two rows fell: Argentina from 100 to 98.4 with USD 14,898.089, and Chile from 99.7 to 99 with USD 17,994.591. Both have higher GDP than any other row below 100 percent."
        ]
      },
      {
        heading: "Access is a share, GDP an average",
        paragraphs: [
          "Access is the share of people with an electricity connection, and it says nothing about reliability, hours of supply or affordability. GDP per capita is total output divided by everyone.",
          "Most rows are already at the ceiling, so this table is mostly a list of countries that look identical on access despite very different incomes. The pair cannot explain the gaps that remain."
        ]
      }
    ],
    caveats: [
      "Of 25 electricity-access rows, 24 join to a GDP-per-capita row and Indonesia is excluded.",
      "Access covers 2017 to 2024 and GDP 2018 to 2025, so the pair columns are one year later.",
      "Access measures whether a household is connected, not how reliable or affordable the supply is.",
      "Eighteen rows are flat, most at 100 percent, so the set has little variation to compare.",
      "No cause is attributed to either series, and the pair cannot show whether income brings connections or connections raise income.",
      "GDP per capita is in current US dollars, not adjusted for purchasing power.",
      "The 24 joined rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Electricity access", meaning: "The percentage of the population with an electricity connection." },
      { term: "GDP per capita", meaning: "Gross domestic product divided by population, in current US dollars." },
      { term: "Ceiling effect", meaning: "When a share reaches 100 percent, it can no longer distinguish the countries above it." }
    ],
    cannotAnswer: [
      "Whether more income extends access or wider access raises income.",
      "How many hours of electricity a connected household actually receives.",
      "What separates the countries that all report 100 percent."
    ],
    wouldChange: [
      "Measures of supply reliability and consumption per connected household.",
      "Access data for low-income countries missing from this set.",
      "GDP at purchasing power parity."
    ]
  },
  {
    slug: "maternal-mortality-and-fertility",
    eyebrow: "Maternal mortality and fertility · 25 joined countries",
    title: "Maternal mortality and fertility: high rates of both at the top, Israel as the loud exception",
    description:
      "Ghana pairs 234 maternal deaths per 100,000 live births with fertility 3.344; Israel pairs 2 with 2.87. Bangladesh records 115 with 2.138, India 80 with 1.962.",
    h1: "Do countries with higher fertility also have higher maternal mortality?",
    shortAnswer:
      "Mostly in this sample, with clear exceptions. Of 26 maternal-mortality rows, 25 join to a fertility row and Kenya is excluded. Ghana has the highest maternal ratio, 234 per 100,000 live births, with fertility 3.344, followed by Indonesia at 140 with 2.115 and Bangladesh at 115 with 2.138. Yet Israel pairs the second-highest fertility, 2.87, with the lowest maternal ratio, 2, and Egypt pairs 2.735 fertility with 17. Brazil rose from 64 to 67 while fertility fell from 1.74 to 1.614. Two indicators in one cross-section cannot show which causes which.",
    tableCaption:
      "Maternal mortality ratio and fertility rate, sorted by the latest maternal ratio. Each column keeps its own first and latest year.",
    sortLabel: "Sorted by the latest maternal mortality ratio, highest first.",
    sections: [
      {
        heading: "High maternal ratios come with higher fertility",
        paragraphs: [
          "The top of the maternal column is Ghana (234, 3.344), Indonesia (140, 2.115) and Bangladesh (115, 2.138), each with fertility above 2. India (80, 1.962) follows, and the next rows, Brazil (67, 1.614) and Colombia (59, 1.634), are already below 2 births per woman.",
          "Ghana's ratio fell from 296 to 234 while its fertility fell from 3.715 to 3.344, and Bangladesh's fell from 191 to 115 while fertility went from 2.205 to 2.138."
        ]
      },
      {
        heading: "The exceptions",
        paragraphs: [
          "Israel pairs 2.87 fertility with a maternal ratio of 2, tied with Australia for the lowest. Egypt records 2.735 fertility at 17, and China 1.013 at 16.",
          "Brazil (67, 1.614) and Finland (8, 1.25) both rose in maternal mortality, from 64 and 7, while their fertility fell from 1.74 and 1.49."
        ]
      },
      {
        heading: "Births per woman against deaths per birth",
        paragraphs: [
          "Fertility counts births per woman; maternal mortality counts deaths per 100,000 live births. They meet at birth but measure different things: a country can have many births and few deaths, or few births and more deaths per birth.",
          "The maternal series covers 2016 to 2023 and fertility 2017 to 2024, so the columns are close but not identical in time."
        ]
      }
    ],
    caveats: [
      "Of 26 maternal-mortality rows, 25 join to a fertility row and Kenya is excluded.",
      "Maternal mortality covers 2016 to 2023 and fertility 2017 to 2024.",
      "The maternal ratio is a modelled estimate with a wide uncertainty range, especially where deaths are poorly registered.",
      "Fertility is a period rate, not the completed family size of any cohort.",
      "No cause is attributed to either series, and the pair cannot show whether more births raise maternal risk or the reverse.",
      "Two rows rose in maternal mortality and five were flat; eighteen fell, so the latest snapshot mixes directions.",
      "National averages hide differences by age, region and income, and the 25 rows are a sample."
    ],
    definitions: [
      { term: "Maternal mortality ratio", meaning: "Maternal deaths per 100,000 live births in a period." },
      { term: "Total fertility rate", meaning: "The births per woman implied by one year's age-specific birth rates." },
      { term: "Modelled estimate", meaning: "A figure produced by combining registration, surveys and adjustment methods rather than a direct count." }
    ],
    cannotAnswer: [
      "Whether higher fertility causes more maternal deaths, or common conditions drive both.",
      "How maternal risk differs by age or by the number of previous births.",
      "How much of each ratio reflects registered deaths versus modelled estimates."
    ],
    wouldChange: [
      "Registered maternal deaths with complete coverage.",
      "Age-specific fertility and maternal risk.",
      "Data on delivery care, which sits between births and deaths."
    ]
  },
  {
    slug: "business-density-and-population",
    eyebrow: "New business density and population · 24 joined countries",
    title: "Business density and population: China and India are neck and neck on people and far apart on firms",
    description:
      "China records 15.591 new businesses per 1,000 working-age people at 1,406.585 million residents; India records 0.175 at 1,463.866 million. The United Kingdom leads at 19.191.",
    h1: "Does a bigger population mean more new businesses per person?",
    shortAnswer:
      "No. Of 25 business-density rows, 24 join to a population row and Germany is excluded. China and India have almost the same population, 1,406.585 and 1,463.866 million, but densities of 15.591 and 0.175 per 1,000 working-age people. The United Kingdom has the highest density, 19.191, at 69.487 million, and Bangladesh the lowest, 0.065, at 175.687 million. Australia records 18.061 at 27.614 million. Two indicators in one cross-section cannot show which causes which.",
    tableCaption:
      "New business density and population, sorted by the latest density. Density counts registrations per 1,000 working-age people, not per resident.",
    sortLabel: "Sorted by the latest new business density, highest first.",
    sections: [
      {
        heading: "The top of the density column",
        paragraphs: [
          "The United Kingdom (19.191, 69.487 million), Australia (18.061, 27.614) and China (15.591, 1,406.585) lead. Their populations run from 27.614 to 1,406.585 million.",
          "Chile (9.09, 19.86), Denmark (6.849, 6.009), France (6.817, 68.72) and Brazil (6.667, 212.812) follow, with populations from 6.009 to 212.812 million."
        ]
      },
      {
        heading: "Where population size does not order density",
        paragraphs: [
          "India is the largest population, 1,463.866 million, and sits near the bottom at 0.175, below Japan's 0.576 at 123.367 and Italy's 3.09 at 58.916. Bangladesh, 175.687 million, is last at 0.065.",
          "Indonesia, 285.721 million, records 0.944, while Ireland at 5.484 million records 6.646. Egypt, 118.366 million, reaches 0.265, below Austria's 1 at 9.208."
        ]
      },
      {
        heading: "Two different denominators",
        paragraphs: [
          "Density is new registrations per 1,000 working-age people, so its denominator is not the total the pair column reports.",
          "Registration rules differ: one country's new business may be a sole proprietorship that another does not count, and a registry reform can move the series without any change in actual firm creation."
        ]
      }
    ],
    caveats: [
      "Of 25 new-business-density rows, 24 join to a population row and Germany is excluded.",
      "Density covers 2015 to 2024 and population 2018 to 2025; rows start in different years.",
      "Density is per 1,000 working-age people, while the pair column is total population.",
      "Registration rules and thresholds differ by country, so a new business is not the same object everywhere.",
      "No cause is attributed to either series, and the pair cannot show whether population size changes firm creation or the reverse.",
      "Seventeen rows rose and seven fell, so the latest snapshot hides opposite movements.",
      "The 24 joined rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "New business density", meaning: "New registrations of limited liability companies per 1,000 working-age people." },
      { term: "Population", meaning: "Total residents in millions, as estimated for the year." },
      { term: "Registration", meaning: "A firm's legal entry in a national business registry, which is not the same as a firm starting to operate." }
    ],
    cannotAnswer: [
      "Whether more people produce more firms or more firms attract people.",
      "How many of the registered firms survive or employ anyone.",
      "Why two countries of similar size differ so much in registrations."
    ],
    wouldChange: [
      "Business survival and employment data, not just registrations.",
      "A common definition of new business across countries.",
      "Working-age population counts from the same year as the density."
    ]
  },
  {
    slug: "energy-use-and-life-expectancy",
    eyebrow: "Energy use and life expectancy · 24 joined countries",
    title: "Energy use and life expectancy: Canada uses far more energy than Switzerland and lives shorter",
    description:
      "Canada pairs 7,119.377 kg of oil equivalent per person with 82.108 years; Switzerland pairs 2,482.975 with 84.407. Bangladesh has the lowest energy use, 288.333, and 74.93 years.",
    h1: "Does using more energy per person come with longer lives?",
    shortAnswer:
      "At the bottom yes, at the top no. Of 25 energy-use rows, 24 join to a life-expectancy row and Japan is excluded. Bangladesh uses the least energy in the set, 288.333 kg of oil equivalent per person, and records 74.93 years, while Ghana at 394.919 records 65.695. Canada uses the most, 7,119.377, yet reaches 82.108, below Switzerland's 84.407 at 2,482.975. China pairs 2,946.807 with 78.017, below the United Kingdom's 81.387 at 2,095.412. Two indicators in one cross-section cannot show which causes which.",
    tableCaption:
      "Energy use per capita and life expectancy at birth, sorted by the latest energy use. Both series cover 2017 to 2024.",
    sortLabel: "Sorted by the latest energy use per person, highest first.",
    sections: [
      {
        heading: "The bottom of the energy column",
        paragraphs: [
          "Bangladesh (288.333, 74.93), Ghana (394.919, 65.695), India (776.537, 72.235), Colombia (843.883, 77.913) and Egypt (883.226, 71.806) have the least energy. Life expectancy across them runs from 65.695 to 77.913, so at similar low consumption the years differ widely."
        ]
      },
      {
        heading: "The top does not add years",
        paragraphs: [
          "Canada (7,119.377, 82.108), Finland (5,647.367, 82.337), Australia (4,999.853, 83.051) and Belgium (4,076.621, 82.3) use the most. Switzerland (2,482.975, 84.407), Spain (2,306.494, 83.888) and Italy (2,248.357, 83.951) reach similar or higher lifespans with far less energy.",
          "Germany is the only row where life expectancy fell, from 80.993 to 80.793, while its energy use fell from 3,763.196 to 2,874.383."
        ]
      },
      {
        heading: "Same years, different units",
        paragraphs: [
          "Both series cover 2017 to 2024 for every joined row, one of the few pairs here with identical windows.",
          "Energy use is a consumption total per person, not a measure of clean or dirty fuel, and life expectancy is a period average. A country can consume more and live shorter for reasons this table cannot separate."
        ]
      }
    ],
    caveats: [
      "Of 25 energy-use rows, 24 join to a life-expectancy row and Japan is excluded.",
      "Both series cover 2017 to 2024 for every joined row.",
      "Energy use counts all primary energy, not electricity, and not how clean the fuel is.",
      "Life expectancy is a period estimate, not the lifespan of anyone alive.",
      "No cause is attributed to either series, and the pair cannot show whether energy use extends lives or longer-lived people consume more.",
      "Seventeen rows fell in energy use and seven rose, so the latest direction is mostly down while life expectancy rose in all but one row.",
      "Both are national averages, and the 24 rows are those with notes in both series, not the world."
    ],
    definitions: [
      { term: "Energy use per capita", meaning: "Primary energy consumed per person, in kilograms of oil equivalent." },
      { term: "Life expectancy at birth", meaning: "The expected lifespan of a newborn if mortality at each age stayed at that year's level." },
      { term: "Primary energy", meaning: "Energy as it is extracted or imported, before conversion into electricity or refined fuels." }
    ],
    cannotAnswer: [
      "Whether more energy extends life or longer-lived populations consume more.",
      "How much of the energy is used by households rather than industry or transport.",
      "Whether the pattern would hold with clean-energy consumption only."
    ],
    wouldChange: [
      "Energy split by fuel and by end use.",
      "Age-specific mortality alongside energy use.",
      "A longer window than 2017 to 2024."
    ]
  },
  {
    slug: "electricity-mix-where-power-comes-from",
    eyebrow: "Electricity mix · 8 countries",
    title: "Where Does a Country's Electricity Come From?",
    description:
      "Generation by source in eight economies, latest Ember year each. Austria runs mostly on hydro, Germany's renewable share is built on wind and solar, and Poland and India still lean on coal.",
    h1: "Where does a country's electricity actually come from?",
    shortAnswer:
      "Austria's renewable share is 83.597 percent in 2025, the highest in this set. Germany reaches 59.092 percent in 2025 with a wind- and solar-heavy mix, while Poland's renewable share is 31.508 percent in 2025 because coal still anchors its generation. The same renewable percentage can describe three different power systems.",
    tableCaption:
      "Renewable share of electricity generation, derived from Ember generation by source. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest renewable share, highest first.",
    figure: { src: "/images/data-stories/electricity-mix-where-power-comes-from.svg", alt: "Donut charts of electricity generation mix for eight countries in their latest Ember year. Renewable shares: Austria 83.6 percent, Germany 59.1, China 37.0, Poland 31.5, France 26.1, United States 25.6, India 24.1, Indonesia 18.1.", caption: "Generation mix by source in each country's latest Ember year. Centre labels show the renewable share (hydro, wind, solar, bioenergy, other renewables). Source: Ember via Our World in Data, retrieved December 2026.", width: 1600, height: 1080 },
    sections: [
      {
        heading: "The same renewable share, different systems",
        paragraphs: [
          "Austria's renewable share of 83.597 percent in 2025 is the highest in this set, and hydroelectric generation is its largest single source in the Ember data. Germany reaches 59.092 percent in 2025 through a different route, with wind and solar carrying most of the renewable output. France, at 26.064 percent in 2025, sits lowest among the European economies here because nuclear generation, which this indicator does not count as renewable, supplies a large share of its electricity.",
          "That composition matters more than the headline share. A hydro-heavy system imports its weather risk through reservoir levels in dry years. A wind- and solar-heavy system imports variability on hourly timescales. A nuclear-heavy system has neither problem at the same scale, and a coal-heavy system has a carbon problem instead. The renewable percentage alone cannot distinguish these cases, which is why the chart above shows the full mix rather than the single share the table ranks."
        ]
      },
      {
        heading: "Coal persists where the mix is dirtiest",
        paragraphs: [
          "In Poland the largest single source in the latest Ember year is coal, and in India it is also coal. Their renewable shares, 31.508 percent for Poland in 2025 and 24.067 percent for India in 2025, are therefore built on top of a coal base rather than replacing it. China (37.044 percent renewable in 2025) and Indonesia (18.09 percent in 2024) show the same pattern at larger scale: renewables growing inside a still coal-anchored system.",
          "The United States sits between these cases at 25.638 percent renewable in 2025. Comparing only the renewable share would rank the United States below Poland, yet their systems, risks, and transition problems are not similar at all."
        ]
      },
      {
        heading: "What generation mix cannot tell you",
        paragraphs: [
          "Generation shares describe what was produced inside a country in a year. They do not show imports and exports across borders, which can move a consumption mix away from a production mix. They do not show capacity: a megawatt of solar capacity produces far fewer megawatt-hours over a year than a megawatt of nuclear capacity, so capacity rankings and generation rankings differ. And they do not show when power was produced, which is what prices and reliability depend on hour by hour.",
          "Weather also moves the shares. A dry year lowers hydro output and mechanically lowers the renewable share even if no plant changed. Reading a single latest year as a permanent national character is therefore a mistake this page tries to avoid by showing the first-to-latest change in the table alongside the latest mix in the chart."
        ]
      }
    ],
    caveats: [
      "Latest years differ by country: Indonesia ends in 2024 and the other seven end in 2025, the latest year in the Ember via Our World in Data series used here.",
      "Shares are derived from generation in terawatt-hours by source. Small shares below the rounding used in the chart may not sum to exactly the renewable total shown in the table.",
      "Renewable here means hydro, wind, solar, bioenergy, and other renewables as grouped from the Ember source columns. Nuclear is low-carbon but is not counted as renewable in this indicator.",
      "Generation is production inside the country. Electricity traded across borders is not reallocated to consuming countries here.",
      "A single weather year can move hydro and wind shares materially, so the latest year is a sample, not a structural constant.",
      "The set is eight named economies chosen to contrast system types, not a representative sample of the world.",
      "No emissions intensity is shown: converting generation shares to emissions requires per-source emission factors that are not part of this dataset."
    ],
    definitions: [
      { term: "Generation mix", meaning: "The share of a country's electricity production from each source in a year, in terawatt-hours." },
      { term: "Renewable share", meaning: "Hydro, wind, solar, bioenergy, and other renewables combined, divided by total generation across all listed sources." },
      { term: "Latest year", meaning: "The most recent year with generation data for that country in the Ember via Our World in Data series." }
    ],
    cannotAnswer: [
      "What consumers actually used, once imports and exports are counted.",
      "Whether the system is reliable or cheap in any given hour.",
      "How much carbon dioxide the mix emitted, which needs emission factors per source."
    ],
    wouldChange: [
      "A consumption-based mix that reallocates traded electricity to importing countries.",
      "Installed capacity by source next to generation, to separate build-out from output.",
      "Hourly or seasonal mixes, which would expose variability the annual shares hide."
    ]
  },
  {
    slug: "gini-the-latest-picture",
    eyebrow: "Income inequality · 54 countries",
    title: "Inequality Inside Growth: The Latest Gini Picture",
    description:
      "Latest Gini readings across 54 countries, from 54.4 in Colombia (2024) to 23 in India (2023).",
    h1: "How unequal is income in the latest Gini readings?",
    shortAnswer:
      "Latest Gini readings in this set run from 23 in India (2023) to 54.4 in Colombia (2024), with a median of 33.5. The spread is wide enough that two countries at similar income levels can sit at opposite ends of this distribution, which is the subject of the paired story with GDP per capita.",
    tableCaption:
      "Gini index, sorted by latest reading, highest first. Each row shows its own first and latest survey year.",
    sortLabel: "Sorted by latest Gini, highest (most unequal) first.",
    figure: { src: "/images/data-stories/gini-the-latest-picture.svg", alt: "Dumbbell chart of Gini index first to latest readings for 54 countries, sorted by latest inequality. Colombia is highest at 54.4 in 2024 and India lowest at 23 in 2023.", caption: "First (grey) to latest (blue) Gini readings by country, sorted by latest value. Survey years differ by country; see the table for each country's years. Source: World Bank SI.POV.GINI, retrieved December 2026.", width: 1600, height: 2822 },
    sections: [
      {
        heading: "A wide spread behind similar averages",
        paragraphs: [
          "The most unequal latest reading in this set is 54.4 in Colombia (2024), and the least unequal is 23 in India (2023). The median of the set is 33.5, which means half of these countries record a Gini below that value and half above it. A single global average would hide nearly all of this variation.",
          "Survey-based Gini values also differ in what they measure. Some countries report income received, others report consumption spending, and consumption is usually distributed more evenly than income because households smooth their spending. Two countries can therefore look different in this table partly because their surveys ask different questions, not only because their distributions differ."
        ]
      },
      {
        heading: "Sparse years behind many readings",
        paragraphs: [
          "Country series here hold between 2 and 62 observations, and the latest readings span from 2013 to 2025. A country whose latest survey is old describes its distribution then, not now. Comparing it with a country surveyed recently compares two different points in two different economic histories.",
          "That sparsity is itself a finding. Inequality is measured by household surveys that many statistical systems run only every few years, so the freshest comparable picture is uneven by construction. The table shows each row's own years for exactly this reason."
        ]
      },
      {
        heading: "What the Gini index cannot tell you",
        paragraphs: [
          "The Gini index summarises a whole distribution in one number, and many different distributions produce the same number. A society with a compressed middle and extreme tails can match the Gini of a society with a wide middle and mild tails. The index also says nothing about absolute living standards: a low Gini at a low income level still leaves most households poor, which the paired GDP story takes up directly.",
          "Top incomes are also systematically under-captured in household surveys, because the richest households respond at lower rates and capital income is hard to measure. Survey Gini values should therefore be read as lower-bound estimates of inequality in countries where top-end under-coverage is severe, not as exact measurements."
        ]
      }
    ],
    caveats: [
      "Survey years differ widely by country, from first readings as early as 1963 to latest readings in 2025.",
      "Some countries measure income and others measure consumption; consumption-based Gini values tend to come out lower for the same underlying welfare distribution.",
      "Household surveys under-capture top incomes and capital income, so measured inequality can be understated where top-end response is weak.",
      "The set holds the 54 countries with a usable Gini series in the underlying notes, not every country, so the median describes this sample only.",
      "A Gini value is a relative shape measure. It says nothing about the level of income at which the distribution sits.",
      "Values are rounded to at most three decimals as held in the source series; small differences between neighbouring rows are not meaningful ranks.",
      "No causal claim is made: this page orders readings, it does not explain why a distribution took its shape."
    ],
    definitions: [
      { term: "Gini index", meaning: "A summary of income or consumption inequality on a scale where lower values mean a more equal distribution. The World Bank publishes it from household survey microdata." },
      { term: "First and latest reading", meaning: "The earliest and most recent survey observations held for that country. They are not fixed calendar years." },
      { term: "Survey basis", meaning: "Whether the underlying survey measured income received or consumption spending, which differs by country." }
    ],
    cannotAnswer: [
      "Whether inequality is rising in countries whose latest survey is several years old.",
      "What the top one percent earns, which household surveys capture poorly.",
      "Whether a low Gini country has high living standards, which needs an income level beside the shape."
    ],
    wouldChange: [
      "Tax-record based top-income shares beside the survey Gini.",
      "A harmonised income-versus-consumption basis for every country in the set.",
      "Newer survey waves for the countries whose latest reading is oldest."
    ]
  },
  {
    slug: "gini-who-moved-fastest",
    eyebrow: "Income inequality · 54 countries",
    title: "Widening and Narrowing: Which Gini Values Moved Fastest",
    description:
      "First-to-latest Gini moves across 54 countries. The largest relative rise is in Hungary (+46.41%), and the largest relative fall is in Kenya (-32.34%).",
    h1: "Which countries' inequality moved fastest between first and latest surveys?",
    shortAnswer:
      "Ranked by relative change, Hungary moved most, from 20.9 in 1987 to 30.6 in 2017 (+46.41%). Ranked by relative fall, Kenya moved most, from 56.9 in 1992 to 38.5 in 2022 (-32.34%). In absolute points the largest rise is Hungary at +9.7 points and the largest fall is Kenya at -18.4 points.",
    tableCaption:
      "Gini change from first to latest reading, sorted by relative change, highest first. Each row shows its own first and latest survey year.",
    sortLabel: "Sorted by relative Gini change, highest first.",
    sections: [
      {
        heading: "Relative moves flatter small bases",
        paragraphs: [
          "Hungary leads the relative ranking at +46.41%, moving from 20.9 to 30.6 index points. Kenya leads the falls at -32.34%, from 56.9 to 38.5. Percentages of an index that starts in the twenties or thirties magnify modest point moves, which is why the absolute ranking matters beside it: by points, the largest rise is Hungary (+9.7) and the largest fall is Kenya (-18.4).",
          "Reading only the percentage column would crown small-base movers as the biggest stories. Reading only points would do the opposite. This page keeps both columns in the table so the two rankings can be checked against each other."
        ]
      },
      {
        heading: "Sparse surveys make fast moves hard to time",
        paragraphs: [
          "Country series here hold between 2 and 62 observations, and first readings run from 1963 to 2015. A move computed between two surveys a decade apart cannot be dated within the decade, and a move between surveys that changed methodology may partly measure the methodology.",
          "That is why this page describes direction and size between observed surveys, and refuses to name a year when inequality turned. The observations do not support that precision."
        ]
      },
      {
        heading: "What a moving Gini cannot tell you",
        paragraphs: [
          "A rising Gini does not say whether top incomes pulled away, bottom incomes fell, or the middle thinned out; all three can produce the same index move. A falling Gini likewise cannot distinguish shared prosperity from levelling down in a recession. The index is a shape summary, and shape summaries need the underlying distribution before any welfare conclusion is drawn.",
          "Nor does a move between surveys prove a policy caused it. Growth episodes, crises, and survey redesigns all move the same column. This page orders the moves; explaining them needs evidence this dataset does not contain."
        ]
      }
    ],
    caveats: [
      "Relative change is computed from the first reading, so small first values produce large percentages for modest point moves.",
      "Survey years differ by country and are often many years apart; the change cannot be dated within the interval.",
      "Some countries changed income-versus-consumption basis or survey design between waves, which can move the index without any real distribution change.",
      "Countries with fewer than two usable observations are excluded, which is why the set holds 54 countries rather than every country with a single Gini reading.",
      "Absolute point moves and relative percent moves rank countries differently; both are shown in the table.",
      "No causal claim is made about why any country's distribution moved.",
      "Values are rounded to at most three decimals as held in the Gini source series."
    ],
    definitions: [
      { term: "Gini index", meaning: "A summary of income or consumption inequality from household surveys, where higher means more unequal." },
      { term: "Change %", meaning: "The absolute point change divided by the first reading, expressed as a percentage. It is not a share of population." },
      { term: "First and latest reading", meaning: "The earliest and most recent survey observations held for that country." }
    ],
    cannotAnswer: [
      "Which part of the distribution moved: top, middle, or bottom.",
      "In which year inequality turned, between surveys spaced years apart.",
      "Whether a policy caused the move, which this dataset cannot identify."
    ],
    wouldChange: [
      "Annual distributional data from tax and survey sources combined.",
      "A consistent income basis across all countries and waves.",
      "Top income shares beside the Gini, to locate where the shape changed."
    ]
  },
  {
    slug: "gini-and-gdp-per-capita",
    eyebrow: "Inequality and income · 45 countries",
    title: "Rich Is Not the Same as Equal: Gini Beside GDP per Capita",
    description:
      "Ireland has the highest GDP per capita in this set at 131,592.462 constant 2015 US dollars (2025) with a Gini of 29. The most unequal latest reading belongs to Colombia at 54.4, and the least unequal to India at 23.",
    h1: "Does higher income per person come with lower inequality?",
    shortAnswer:
      "In this set of 45 countries with both series, income level and inequality do not line up in any simple order. Ireland pairs the highest GDP per capita (131,592.462, 2025) with a Gini of 29, while Colombia records the highest Gini at 54.4 (2024) and India the lowest at 23 (2023). Countries at similar income levels appear at both ends of the inequality ranking.",
    tableCaption:
      "Latest Gini beside latest GDP per capita (constant 2015 US$). Each row shows its own first and latest year for both series.",
    sortLabel: "Sorted by latest Gini, highest first.",
    figure: { src: "/images/data-stories/gini-and-gdp-per-capita.svg", alt: "Scatter of Gini index against GDP per capita on a log scale for 45 countries. Colombia has the highest Gini at 54.4 and India the lowest at 23; labelled points mark the extremes.", caption: "Latest Gini against latest GDP per capita (constant 2015 US$, log scale). Countries with both series only. Sources: World Bank SI.POV.GINI and NY.GDP.PCAP.KD, retrieved December 2026." },
    sections: [
      {
        heading: "Same income level, different shapes",
        paragraphs: [
          "The scatter above plots each country once, with GDP per capita on a logarithmic horizontal axis because income levels span more than an order of magnitude in this set, from under 1,206.304 in Uganda to 131,592.462 in Ireland. At any given income level the vertical spread is wide: Colombia reaches 54.4 while India sits at 23, and countries between them in income do not follow a single line between those poles.",
          "That spread is the finding. If inequality were a mechanical consequence of income level, the dots would collapse toward a curve. They do not, which means distribution is shaped by country-specific institutions, tax and transfer systems, and survey bases on top of whatever income level provides."
        ]
      },
      {
        heading: "Level is not shape",
        paragraphs: [
          "GDP per capita is an average: total output divided by population. The Gini index describes how income is spread around such averages. Two countries can share a similar average and distribute it very differently, and two countries can share a similar Gini at very different averages, as India and Ireland illustrate from opposite ends of this table.",
          "Neither series validates the other. A high average produced by a narrow enclave sector can coexist with a high Gini, and a low average with compressed incomes still leaves most households poor in absolute terms. Reading the pair together is therefore stricter than reading either alone."
        ]
      },
      {
        heading: "What this pairing cannot tell you",
        paragraphs: [
          "The pairing is cross-sectional at latest readings whose years differ by country and by series, so a dot is not a country in a single year. It also cannot say whether getting richer tends to equalise a country over time; that question needs within-country movement, which the movers story on Gini alone takes up.",
          "Survey basis differences follow the Gini series into this chart unchanged. A country measuring consumption can sit below a country measuring income at the same true welfare distribution, and the scatter will show that as a vertical gap with no economic meaning."
        ]
      }
    ],
    caveats: [
      "Only countries with both a Gini series and a GDP per capita series are plotted; countries missing either are excluded, leaving 45 in the set.",
      "Latest years differ between the two series and across countries, so a dot mixes readings from different years.",
      "GDP per capita here is constant 2015 US dollars, which removes domestic price change but not cross-country price-level differences.",
      "Gini survey bases differ between income and consumption across countries, which shifts vertical positions independently of distribution shape.",
      "The horizontal axis is logarithmic: equal horizontal distances mean equal ratios, not equal dollar gaps.",
      "No causal claim is made in either direction between income level and inequality.",
      "Values are rounded to at most three decimals as held in the Gini source series."
    ],
    definitions: [
      { term: "Gini index", meaning: "A summary of how income or consumption is spread across households, where higher values mean more unequal distributions." },
      { term: "GDP per capita, constant 2015 US$", meaning: "Total output divided by population, expressed in inflation-adjusted US dollars so years can be compared within a country." },
      { term: "Paired set", meaning: "The countries that have both series. Countries missing either series are excluded and counted in the pairing note." }
    ],
    cannotAnswer: [
      "Whether becoming richer causes inequality to rise or fall within a country over time.",
      "What absolute living standards are at the bottom of any distribution shown here.",
      "How much of a vertical gap is survey basis rather than real distribution difference."
    ],
    wouldChange: [
      "A harmonised income basis for every Gini in the set.",
      "Within-country time paths plotted beside the cross-section.",
      "Top income shares from tax data beside survey Gini values."
    ]
  },
  {
    slug: "internet-users-the-latest-picture",
    eyebrow: "Connectivity · 58 countries",
    title: "Who Is Online: The Latest Internet Use Picture",
    description:
      "Latest internet-use shares across 58 countries, from 100 percent in Saudi Arabia (2024) to 8.95 percent in Uganda (2024).",
    h1: "What share of people actually use the internet in the latest readings?",
    shortAnswer:
      "Latest readings in this set run from 8.95 percent in Uganda (2024) to 100 percent in Saudi Arabia (2024), with a median of 89.77 percent. The top of the distribution is pressed against the ceiling, where the measure can no longer distinguish countries, while the bottom still has most of the population offline.",
    tableCaption:
      "Internet users as a share of population, sorted by latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest internet use, highest first.",
    figure: { src: "/images/data-stories/internet-users-the-latest-picture.svg", alt: "Horizontal bars of internet users as percent of population for 58 countries, sorted high to low. Saudi Arabia is at 100 percent in 2024 and Uganda lowest near 9 percent.", caption: "Latest internet-use share by country, sorted high to low. Source: World Bank IT.NET.USER.ZS, retrieved December 2026.", width: 1600, height: 3014 },
    sections: [
      {
        heading: "A ceiling at the top, a long tail at the bottom",
        paragraphs: [
          "Saudi Arabia records 100 percent in 2024, at the ceiling of what this indicator can report. Several other countries sit within a few points of that ceiling, where differences of a decimal place reflect estimation choices more than lived connectivity. At the other end, Uganda records 8.95 percent in 2024, so more than nine in ten people there are outside the measured online population. The median country in this set sits at 89.77 percent.",
          "Near the ceiling, the policy question changes. When almost everyone is counted as a user, the remaining gap is about quality, affordability, and skills, none of which this indicator measures. Near the bottom, the question is still basic access. One ranking therefore contains two different problems."
        ]
      },
      {
        heading: "Use is not the same as coverage",
        paragraphs: [
          "This indicator counts people who used the internet, compiled from national household surveys and operator data published through the World Bank. It does not count network coverage: a person can live under a signal and still not use it, for reasons of cost, skills, language, or relevance. Countries with similar coverage can therefore record very different use shares.",
          "Definitions also drift. What counts as using the internet, over what recall period, is set by each country's survey practice within international guidance. Small differences between neighbouring rows should not be read as league positions."
        ]
      },
      {
        heading: "What use share cannot tell you",
        paragraphs: [
          "A use share cannot say what people do online, how often, or on what quality of connection. A country can reach a high share through narrowband mobile access that supports messaging but not much else. Speed, reliability, and price per gigabyte need their own indicators, and none of them is in this table.",
          "It also cannot be read backwards as infrastructure. High use in Saudi Arabia (100 percent, 2024) tells us adoption succeeded there; it does not by itself identify which policy or market structure caused it."
        ]
      }
    ],
    caveats: [
      "Latest years differ by country, from 2020 to 2025; low readings from older surveys describe their year, not the present.",
      "Values at the ceiling cannot show headroom: a reading at the maximum is consistent with anything from full saturation to capped estimation.",
      "Use is measured by household surveys and operator data compiled internationally; recall periods and question wording differ by country.",
      "The set holds the 58 countries with a usable series in the underlying notes, not every country.",
      "Use within the reference period is not the same as regular or broadband use.",
      "No causal claim is made about why adoption differs between countries.",
      "Values are rounded to at most three decimals as held in the internet-use source series."
    ],
    definitions: [
      { term: "Internet users", meaning: "Share of the population reported as using the internet in the reference period, compiled from national sources and published through the World Bank." },
      { term: "Latest reading", meaning: "The most recent observation held for that country, in the year shown in the table." },
      { term: "Ceiling", meaning: "The top of the percentage scale, where the indicator can no longer distinguish between countries." }
    ],
    cannotAnswer: [
      "Whether non-users lack coverage, money, skills, or relevant content.",
      "How fast or reliable connections are for the people counted as users.",
      "Why adoption succeeded in the leading countries."
    ],
    wouldChange: [
      "Quality-of-connection indicators beside use shares.",
      "Affordability data, such as price of a standard data basket.",
      "Newer survey waves for countries whose latest reading is oldest."
    ]
  },
  {
    slug: "internet-users-who-moved-fastest",
    eyebrow: "Connectivity · 58 countries",
    title: "The Great Connection Rush: Fastest Internet Adoption on Record",
    description:
      "First-to-latest internet-use moves across 58 countries. Belgium records the largest relative change from a near-zero first reading, while in percentage points the largest rise is Saudi Arabia at +100 points.",
    h1: "Where did internet use grow fastest between first and latest readings?",
    shortAnswer:
      "Ranked by relative change, Belgium moved most from a near-zero base, from 0.001 percent in 1990 to 95.776 percent in 2024 (an extreme relative rise from a near-zero base). In percentage points, the largest rise is Saudi Arabia at +100 points, and the largest fall is Uganda at +8.95 points. At the bottom of the latest distribution, Uganda still records only 8.95 percent in 2024.",
    tableCaption:
      "Internet-use change from first to latest reading, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change in internet use, highest first.",
    figure: { src: "/images/data-stories/internet-users-who-moved-fastest.svg", alt: "Slope chart of internet use from 2000 to latest readings for selected countries: Belgium, Spain, Italy, Japan, Korea, Rep., Uganda, Ethiopia, Tanzania.", caption: "Internet-use trajectories since 2000 for the five largest relative gainers and the three lowest latest levels. Source: World Bank IT.NET.USER.ZS, retrieved December 2026." },
    sections: [
      {
        heading: "Two rankings, two different rushes",
        paragraphs: [
          "Relative and absolute rankings tell different adoption stories. Belgium leads on relative change (an extreme relative rise from a near-zero base, starting at 0.001 percent in 1990), which a low starting base makes easy to achieve. In percentage points, Saudi Arabia gained most (+100 points to 100 percent in 2024), which requires moving a large share of a whole population. Both statements are true; they answer different questions.",
          "The chart above follows levels over time for the five largest relative gainers and the three lowest latest levels. It makes the ceiling visible: countries that started high had nowhere to rise, while countries that started low dominate the relative ranking even when their latest level remains low."
        ]
      },
      {
        heading: "Falling readings are usually measurement events",
        paragraphs: [
          "The largest fall in points is Uganda at +8.95 points, from 0 percent in 1990 to 8.95 percent in 2024. A fall of that shape in a diffusion series usually reflects a revised survey, a changed reference period, or a new estimation method rather than a population abandoning the internet at scale. This page reports the fall as recorded and does not choose between those explanations, because the series alone cannot.",
          "Ceiling countries face the mirror problem: at or near the maximum, the only direction left in the data is sideways or down through revision. Their small changes should not be read as stalls in real adoption."
        ]
      },
      {
        heading: "What fast adoption cannot tell you",
        paragraphs: [
          "A fast rise in use share does not identify its cause. falling device prices, network rollouts, and survey changes can all produce the same column movement, and this dataset contains none of those drivers. It also cannot say whether new users got broadband, mobile-only access, or shared access, which decide what the connection is worth.",
          "Speed of adoption also hides starting disadvantage. A country can post a huge relative gain and still end below the median of this set, as the lowest latest readings in the table show. Relative records and absolute gaps must be read together."
        ]
      }
    ],
    caveats: [
      "Relative change favours countries that started from very low first readings; in percentage points the ranking reverses for several of them.",
      "First readings span from 1990 onward, so windows differ in length and era between countries.",
      "Falls between surveys can reflect revised methods or reference periods rather than people disconnecting.",
      "Values at the ceiling cannot rise further in this indicator, which compresses measured change for early adopters.",
      "Use is not coverage, speed, or affordability; none of those drivers is in this dataset.",
      "No causal claim is made about why adoption moved at different speeds.",
      "Values are rounded to at most three decimals as held in the internet-use source series behind every row."
    ],
    definitions: [
      { term: "Internet users", meaning: "Share of the population reported as using the internet in the reference period." },
      { term: "Change %", meaning: "The absolute point change divided by the first reading, expressed as a percentage." },
      { term: "Percentage points", meaning: "The arithmetic difference between two percentages, used here when discussing moves in the share itself." }
    ],
    cannotAnswer: [
      "Whether a fall in the series means people stopped using the internet or the survey changed.",
      "What quality of connection new users actually received.",
      "Which policy or price change caused any country's rise."
    ],
    wouldChange: [
      "Household survey microdata with consistent questions across waves.",
      "Coverage and price series beside use, to separate supply from adoption.",
      "Mobile-only versus broadband splits for recent adopters."
    ]
  },
  {
    slug: "internet-users-where-it-stalled",
    eyebrow: "Connectivity · 58 countries",
    title: "Where Internet Use Stalled or Fell From Its Peak",
    description:
      "Countries ranked by fall from their own peak internet-use reading. The largest fall is Philippines, from a peak of 77.867 in 2023 to 67.263 in 2024.",
    h1: "Where did internet use fall furthest below its own peak?",
    shortAnswer:
      "The largest distance below peak in this set belongs to Philippines: a peak of 77.867 percent in 2023 against a latest reading of 67.263 percent in 2024, a fall of 10.604 points. Most other countries sit at or near their own peak, which is exactly what a diffusion series should do; the exceptions mostly record measurement revisions rather than populations going offline.",
    tableCaption:
      "Distance from peak internet-use reading to the latest reading, sorted by fall from peak, highest first. Peak year is shown there as the peak reading's year.",
    sortLabel: "Sorted by fall from peak, highest first.",
    sections: [
      {
        heading: "A fall from peak is not the same as low use",
        paragraphs: [
          "Philippines tops this ranking with a fall of 10.604 points from its peak of 77.867 percent in 2023 to 67.263 percent in 2024. That is a statement about distance from its own history, not about level: the country can still sit in the middle of the latest distribution while topping this ranking. Confusing the two questions, where use is high and where use fell, is the first error this page exists to prevent.",
          "For most countries in the set the latest reading is the peak itself, so their fall from peak is zero. A diffusion indicator behaves that way when adoption only moves forward; the ranking is therefore dominated by a small number of series breaks."
        ]
      },
      {
        heading: "Why measured use falls",
        paragraphs: [
          "Real populations rarely abandon a general-purpose technology at scale, so a falling series usually means the measuring instrument changed: a new survey vehicle, a shorter recall period, a stricter definition of use, or a revised population denominator. Operator-based estimates can also be rebased when subscriptions are cleaned. Each of those produces a step down in the recorded series with no corresponding step down in lived connectivity.",
          "That is why this page refuses to name causes for individual falls. The dataset records that the reading fell; it does not record which of those mechanisms produced the fall, and inventing one would be speculation dressed as explanation."
        ]
      },
      {
        heading: "Stalls at the ceiling are not stalls in access",
        paragraphs: [
          "Countries already recording near-universal use cannot rise further in this indicator, so their flat or slightly falling latest readings are arithmetic, not stagnation. The interesting variation is at the low end, where a country can sit far below its own peak and far below the ceiling at once, which points back to measurement breaks in series that began with early, possibly inflated, estimates.",
          "Reading this ranking together with the latest-level story is the safe way to use it: level tells you where use stands, distance from peak tells you where the series broke or bent. Neither alone is a connectivity verdict."
        ]
      }
    ],
    caveats: [
      "Fall from peak is measured against each country's own maximum reading, whose year differs by country.",
      "A falling recorded share most often reflects a revised survey or estimate, not a population disconnecting at scale.",
      "Countries at the ceiling cannot record further rises, so small falls there are arithmetic rather than stagnation.",
      "First readings span from 1990 onward, so peaks are not drawn from a common window.",
      "The set holds the 58 countries with a usable series in the underlying notes.",
      "No causal claim is made about why any series fell from its peak.",
      "Values are rounded to at most three decimals as held in the internet-use source series for every country row."
    ],
    definitions: [
      { term: "Peak reading", meaning: "The highest internet-use share recorded for that country in its held series, with its year shown in the table." },
      { term: "Fall from peak", meaning: "Peak reading minus the latest reading, in percentage points." },
      { term: "Ceiling effect", meaning: "Once a share approaches its maximum, further measured growth becomes impossible even if underlying access still improves in quality." }
    ],
    cannotAnswer: [
      "Whether a fall reflects behaviour change or a revised survey method.",
      "Which countries are genuinely losing connectivity in lived experience.",
      "How far below potential use any country sits, which needs coverage and price data."
    ],
    wouldChange: [
      "Parallel old- and new-method survey waves that quantify the break.",
      "Operator subscription series beside household surveys.",
      "Quality and affordability indicators for ceiling countries."
    ]
  },
  {
    slug: "co2-emissions-the-latest-picture",
    eyebrow: "Carbon per person · 58 countries",
    title: "Carbon per Person: The Latest Emissions Picture",
    description:
      "Latest CO2 emissions per capita across 58 countries, from 18.464 metric tons in Saudi Arabia (2025) to 0.137 metric tons in Uganda (2025).",
    h1: "How much carbon dioxide does each person account for in the latest readings?",
    shortAnswer:
      "Latest per-person emissions in this set run from 0.137 metric tons in Uganda (2025) to 18.464 metric tons in Saudi Arabia (2025), with a median of 4.058 metric tons. The top of the ranking is dominated by fossil-fuel producers and sparsely populated high-income economies, while the bottom is dominated by low-income populous countries. Per person and in total tell opposite stories for the largest emitters.",
    tableCaption:
      "CO2 emissions per capita in metric tons, sorted by latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest CO2 per capita, highest first.",
    sections: [
      {
        heading: "Per person reverses the total-emissions ranking",
        paragraphs: [
          "Saudi Arabia records the highest latest reading at 18.464 metric tons per person in 2025. Large industrial economies sit lower in this per-person ranking than in total-emissions rankings, because their totals are divided by hundreds of millions of people. Small, energy-intensive economies rise to the top here for the mirror-image reason. Any sentence about responsibility needs to say which denominator it uses.",
          "The median country in this set records 4.058 metric tons per person. That middle value is a property of this country sample, which over-represents large economies, and should not be quoted as a world average."
        ]
      },
      {
        heading: "What per-capita emissions include",
        paragraphs: [
          "These values count carbon dioxide from fossil fuel combustion and cement production attributable to a country's territory, divided by its population. Emissions embodied in traded goods are counted where production happens, not where consumption happens, so a country that imports manufactures can record lower per-person emissions than its consumption would imply.",
          "Land-use emissions and non-CO2 greenhouse gases are outside this indicator. A country can therefore look moderate here while carrying large methane or land-use emissions elsewhere in its account, which this page does not measure."
        ]
      },
      {
        heading: "What the latest year can and cannot support",
        paragraphs: [
          "The latest readings in this set run to 2025, and the most recent year for large emitters in this vintage should be treated as an estimate subject to revision when final inventories arrive. Year-to-year wiggles at the end of the series are partly weather, economic cycles, and inventory timing, not structural change.",
          "Per-capita levels also move mechanically with population. A country can record falling per-person emissions while its total emissions stay flat, if population grows. The paired story with GDP per capita takes up the income side of that identity; this page fixes the level ranking only."
        ]
      }
    ],
    caveats: [
      "Latest years differ by country, up to 2025 in this vintage; final-year values for large emitters are estimates subject to revision.",
      "Territorial accounting counts emissions where production occurs, including emissions embodied in exports, and excludes land-use emissions.",
      "The set holds the 58 countries with a usable series here, not every country, so the median describes this sample only.",
      "Per-person values move with population as well as with emissions; a falling per-person value does not by itself mean falling totals.",
      "Small-island and fossil-producing economies occupy extremes of per-person rankings partly through denominator effects.",
      "No causal claim is made about why any country's level sits where it does.",
      "Values are the source series rounded to at most three decimals in the table."
    ],
    definitions: [
      { term: "CO2 emissions per capita", meaning: "Carbon dioxide from fossil fuel combustion and cement production, divided by population, in metric tons per person. Source: Global Carbon Project via Our World in Data." },
      { term: "Latest reading", meaning: "The most recent year held for that country in this dataset vintage." },
      { term: "Territorial accounting", meaning: "Counting emissions where fuel is burned or cement is produced, rather than where the resulting goods are consumed." }
    ],
    cannotAnswer: [
      "Which country's consumption causes the most emissions once traded goods are included.",
      "Whether a falling per-person series means falling national totals.",
      "How any country compares on total greenhouse gases including methane and land use."
    ],
    wouldChange: [
      "Consumption-based (trade-adjusted) emissions per person beside territorial values.",
      "Final inventory values replacing the estimated latest year.",
      "Total emissions beside per-person values in the same table."
    ]
  },
  {
    slug: "co2-and-gdp-per-capita",
    eyebrow: "Carbon and income · 47 countries with both series",
    title: "Decoupling: Growing Richer While Emitting Less per Person",
    description:
      "First-to-latest changes in GDP per capita against CO2 per capita for countries with both series. Poland pairs GDP-per-capita growth with falling per-person emissions, while Viet Nam grew on both axes.",
    h1: "Can income per person rise while emissions per person fall?",
    shortAnswer:
      "In this paired set, countries sit in different quadrants rather than along one line. Poland grew GDP per capita from 28,419.578 constant 2015 US dollars latest reading while its CO2 per capita change was -24.77%, placing it in the growth-with-falling-emissions quadrant. Viet Nam grew on both axes, with CO2 per capita change at +1024.36%. The highest latest per-person emitter here is Saudi Arabia at 18.464 metric tons in 2025. Whether the lower-right quadrant is decoupling or offshoring is the question this page refuses to settle from these two series alone.",
    tableCaption:
      "CO2 per capita beside GDP per capita (constant 2015 US$), first and latest readings for both series. Each row shows its own years.",
    sortLabel: "Sorted by latest CO2 per capita, highest first.",
    figure: { src: "/images/data-stories/co2-and-gdp-per-capita.svg", alt: "Scatter of GDP per capita change against CO2 per capita change for 47 countries. Labelled extremes sit in the corners; the lower-right quadrant combines GDP growth with falling per-person emissions.", caption: "Change in GDP per capita (horizontal) against change in CO2 per capita (vertical), first to latest reading per country. Sources: Global Carbon Project via OWID; World Bank NY.GDP.PCAP.KD. Retrieved December 2026." },
    sections: [
      {
        heading: "Four quadrants, four different stories",
        paragraphs: [
          "The scatter plots percentage change in GDP per capita horizontally against percentage change in CO2 per capita vertically, first reading to latest for both series in each country. The lower-right quadrant, income up and emissions per person down, is where decoupling claims live. Its clearest case here by income growth is Poland, whose CO2 per capita change is -24.77% over its window. The upper-right quadrant, both rising, is dominated in this set by economies still industrialising their energy systems, led vertically by Viet Nam at +1024.36%.",
          "Window length matters as much as direction. A country whose first reading is in the nineteen-nineties accumulated three decades of structural change into one dot, while a country measured over a shorter modern window shows a different kind of move entirely. The table keeps both years visible for exactly that reason."
        ]
      },
      {
        heading: "Territorial decoupling can hide leakage",
        paragraphs: [
          "These emissions are counted where fuel is burned. A rich economy can move manufacturing abroad, record falling territorial CO2 per person, and still consume the same carbon-intensive goods through imports. The scatter cannot distinguish genuine efficiency gains from that relocation, and this page does not try: it plots the territorial account and labels it as such.",
          "Per-capita framing adds a second subtlety. Emissions per person can fall through population growth alone while national totals stay flat, and GDP per capita can rise through denominator changes as well as output growth. Both axes are ratios, so quadrant membership is a statement about ratios moving, not about absolute tonnages."
        ]
      },
      {
        heading: "What decoupling would need to be proven",
        paragraphs: [
          "A serious decoupling claim needs three things this paired table does not contain: consumption-based emissions to rule out leakage, absolute totals beside per-person values to rule out denominator effects, and a window long and stable enough that endpoint choice does not dictate the quadrant. Endpoint sensitivity is real here: choosing a recession year or a boom year as the latest reading can move a country vertically by several points.",
          "What the scatter legitimately shows is narrower and still useful: income growth and per-person emissions growth are not mechanically locked together in this sample, and the countries in the lower-right quadrant are where a decoupling investigation should start, not where it ends."
        ]
      }
    ],
    caveats: [
      "Only countries with both series are plotted; the paired set holds 47 countries and excludes the rest.",
      "First and latest years differ by country and by series, so changes span different windows and are not strictly comparable as rates.",
      "Emissions are territorial. Consumption-driven emissions embodied in imports are not reallocated to the importing country.",
      "Both axes are per-capita ratios; population change moves them independently of totals.",
      "Endpoint years can be recession, boom, or weather-distorted years, which moves a country between quadrants without structural change.",
      "No causal claim is made that growth caused emissions to fall, or the reverse, in any quadrant.",
      "GDP per capita is in constant 2015 US dollars; CO2 values are the Global Carbon Project series via Our World in Data, retrieved December 2026."
    ],
    definitions: [
      { term: "Decoupling (as plotted here)", meaning: "GDP per capita rising between first and latest readings while CO2 per capita falls over its own window. A descriptive quadrant, not a proven mechanism." },
      { term: "CO2 emissions per capita", meaning: "Carbon dioxide from fossil fuel combustion and cement production divided by population, metric tons per person." },
      { term: "GDP per capita, constant 2015 US$", meaning: "Total output divided by population in inflation-adjusted US dollars." }
    ],
    cannotAnswer: [
      "Whether lower-right countries genuinely decoupled or offshored their emissions.",
      "Whether national totals fell, which per-person ratios alone cannot show.",
      "Which policies caused any country's quadrant position."
    ],
    wouldChange: [
      "Consumption-based CO2 per person beside territorial values.",
      "Absolute emissions totals alongside per-person changes.",
      "Common fixed windows for both series across all countries."
    ]
  },
  {
    slug: "electricity-access-rural-vs-urban",
    eyebrow: "Electricity access split · 58 paired countries",
    title: "City Power, Village Dark: The Rural-Urban Electricity Gap",
    description:
      "Urban access reaches 85.5 percent in Nigeria (2024) while rural access is 23.5 percent (2024), the widest gap in this paired set.",
    h1: "How wide is the electricity gap between city and village now?",
    shortAnswer:
      "The widest urban-rural gap in this paired set belongs to Nigeria: urban access of 85.5 percent in 2024 against rural access of 23.5 percent in 2024. At the other end, 38 countries record both series at the ceiling in their latest readings, where the gap has closed to measurement limits. National averages hide this split entirely, which is why this story plots the two series side by side instead of averaging them.",
    tableCaption:
      "Rural access (first and latest) beside urban access (first and latest). Each row shows its own years for both series.",
    sortLabel: "Sorted by latest rural access, highest first.",
    figure: { src: "/images/data-stories/electricity-access-rural-vs-urban.svg", alt: "Dumbbell chart comparing urban and rural electricity access latest readings for 58 countries, sorted by the urban-rural gap. Nigeria shows the widest gap near the bottom at rural 23.5 percent.", caption: "Urban (blue) vs rural (grey) electricity access, latest reading per country, sorted by gap. Source: World Bank EG.ELC.ACCS.UR.ZS / EG.ELC.ACCS.RU.ZS, retrieved December 2026.", width: 1600, height: 3014 },
    sections: [
      {
        heading: "The widest gaps are rural stories",
        paragraphs: [
          "Nigeria carries the widest gap here, with urban access at 85.5 percent (2024) against rural access at 23.5 percent (2024). The bottom of the rural ranking in the table is occupied by countries whose cities are largely electrified while most rural households are not, so a national access figure for such a country describes the urban experience far better than the rural one.",
          "Sorted by gap rather than by level, the chart makes the ordering of unfinished business visible. Countries near the top of the rural ranking have largely closed the split; countries near the bottom have built urban systems without extending the same reach into villages."
        ]
      },
      {
        heading: "Why the gap closes last in villages",
        paragraphs: [
          "Rural electrification is the expensive last mile: dispersed households, long feeder lines, and low consumption per connection raise the cost per household connected relative to dense urban networks. The series here cannot test that explanation, because they record outcomes only. What they do show is the shape any explanation must fit: urban access saturates first, rural access follows later and slower, and the gap between them is widest in the middle of that sequence.",
          "Grid extension is also not the only route. Mini-grids and standalone solar systems count toward access in the underlying tracking methodology, which matters most precisely in the rural areas where this gap is widest. A falling gap can therefore reflect off-grid adoption as well as grid extension, and the two have different implications for service quality that this indicator cannot separate."
        ]
      },
      {
        heading: "What the split cannot tell you",
        paragraphs: [
          "Access, urban or rural, records whether a household is counted as having electricity access under the tracking definition. It does not record hours of supply, voltage quality, affordability, or whether the connection survives a billing dispute. Two villages both counted as accessed can live with entirely different electricity realities.",
          "The split also cannot say why a specific country's gap is wide. Settlement patterns, terrain, income, and utility finances all plausibly contribute. This page orders the gaps; the explanations need evidence the access series does not contain."
        ]
      }
    ],
    caveats: [
      "Urban and rural series are taken from their own latest readings, whose years can differ within a country row.",
      "Access values are modeled tracking estimates published through the World Bank, not meter counts; rural estimation between surveys is especially uncertain.",
      "Access counts mini-grid and standalone systems under the tracking methodology, not only grid connections.",
      "Countries missing either the rural or the urban series are excluded from the paired set, leaving 58 countries.",
      "The gap is the difference between two percentages; it is not itself a row value in the source series.",
      "No causal claim is made about why any country's gap is wide or narrow.",
      "Values are rounded to at most three decimals as held in the access-tracking source series."
    ],
    definitions: [
      { term: "Electricity access, urban", meaning: "Share of the urban population with access to electricity in the World Bank tracking series." },
      { term: "Electricity access, rural", meaning: "Share of the rural population with access to electricity in the same tracking series." },
      { term: "Gap", meaning: "Urban access minus rural access for the same country, computed from the two latest readings shown in the table row." }
    ],
    cannotAnswer: [
      "How many hours a day rural households actually have power.",
      "Whether closing gaps came from grid extension or off-grid systems.",
      "What households pay for the access they are counted as having."
    ],
    wouldChange: [
      "Tier-of-access data covering capacity, duration, and reliability.",
      "A common latest year for both series in every country.",
      "Household expenditure data beside the access split."
    ]
  },
  {
    slug: "undernourishment-the-latest-picture",
    eyebrow: "Food security · 55 countries",
    title: "Hunger in the Latest Readings: Prevalence of Undernourishment",
    description:
      "Latest undernourishment prevalence across 55 countries, from 34.9 percent in Kenya (2024) down to the published floor of 2.5 percent in United States (2024).",
    h1: "How prevalent is undernourishment in the latest readings?",
    shortAnswer:
      "The highest latest prevalence in this set is 34.9 percent in Kenya (2024), and the median country sits at 2.5 percent. At the bottom of the ranking, values bunch at 2.5 percent, which is the published floor for very low prevalence rather than an exact measurement. The right tail, not the average, is where this indicator carries its information.",
    tableCaption:
      "Prevalence of undernourishment, sorted by latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest undernourishment prevalence, highest first.",
    figure: { src: "/images/data-stories/undernourishment-the-latest-picture.svg", alt: "Horizontal bars of undernourishment prevalence for 55 countries, sorted high to low. Kenya is highest at 34.9 percent in 2024; many high-income countries sit at the 2.5 percent floor.", caption: "Latest undernourishment prevalence by country, sorted high to low. Values at 2.5 are the published floor for very low prevalence. Source: World Bank SN.ITK.DEFC.ZS, retrieved December 2026.", width: 1600, height: 2870 },
    sections: [
      {
        heading: "A long right tail, a crowded floor",
        paragraphs: [
          "Kenya records the highest latest prevalence at 34.9 percent in 2024. Countries cluster at the bottom instead: many record exactly 2.5 percent, the floor below which the source reports very low prevalence. Rankings among floor countries are therefore meaningless, and the honest reading of the bottom half of this table is that undernourishment is low and imprecisely measured there, not that it is ranked.",
          "The median of this set is 2.5 percent, but the median describes the sample, which over-represents large economies. The policy-relevant information sits in the tail: the handful of countries still recording prevalence in double digits in their latest readings."
        ]
      },
      {
        heading: "Modelled estimates, not headcounts",
        paragraphs: [
          "Prevalence of undernourishment is a modelled estimate from the Food and Agriculture Organization, published through the World Bank. It combines national food supply accounts with assumptions about distribution within the population and minimum dietary energy requirements. It is not a count of hungry individuals identified in a survey, and it moves smoothly by construction rather than jumping with each harvest.",
          "That modelling is a strength for comparability and a weakness for timeliness. Conflict and disaster shocks that cut food access within a single year can enter the series late or attenuated. A flat recent reading in a crisis country should be read as the estimate catching up, not proof that nothing happened."
        ]
      },
      {
        heading: "What prevalence cannot tell you",
        paragraphs: [
          "A national prevalence share cannot say who is undernourished: children, the elderly, rural households, and urban informal workers can face very different rates inside one average. It also measures calorie insufficiency against a minimum threshold, not diet quality, micronutrient deficiency, or stunting outcomes, which are separate indicators with separate stories.",
          "Nor can it attribute causes. Drought, conflict, import dependence, and income shocks all surface in the same single percentage. This page orders the latest readings and flags where they rose; explaining any single country's movement needs evidence beyond this series."
        ]
      }
    ],
    caveats: [
      "Values at 2.5 percent are the published floor for very low prevalence and should be read as at most that value, not as exact readings.",
      "Latest years differ by country, from 2024 to 2024.",
      "The series is modelled by the FAO from food supply and distribution assumptions; it is not a direct headcount from surveys.",
      "The set holds the 55 countries with a usable series here, so the median describes this sample only.",
      "National prevalence hides subnational and group differences in who is undernourished.",
      "No causal claim is made about why any country's prevalence sits where it does.",
      "Values are rounded to at most three decimals as held in the FAO undernourishment source series."
    ],
    definitions: [
      { term: "Prevalence of undernourishment", meaning: "Share of the population whose dietary energy consumption is below the minimum required for a healthy life, estimated by the FAO and published through the World Bank." },
      { term: "Published floor", meaning: "The lowest value the source reports for very low prevalence countries; readings at the floor are censored, not exact." },
      { term: "Latest reading", meaning: "The latest survey-based estimate held for that country, with its year shown in the table row." }
    ],
    cannotAnswer: [
      "Which groups inside a country carry the undernourishment burden.",
      "Whether diets are nutritionally adequate beyond minimum calories.",
      "Why prevalence rose or fell in a specific country."
    ],
    wouldChange: [
      "Subnational and child-specific nutrition indicators beside the national share.",
      "Survey-based consumption data to validate the modelled estimates.",
      "Newer FAO vintages for countries whose latest reading is oldest."
    ]
  },
  {
    slug: "undernourishment-where-it-rose",
    eyebrow: "Food security · 55 countries",
    title: "Where Hunger Rose: Undernourishment on the Increase",
    description:
      "Countries ranked by relative rise in undernourishment prevalence, first to latest reading. The largest relative rise is in South Africa (+211.11%).",
    h1: "Where has undernourishment risen between first and latest readings?",
    shortAnswer:
      "Ranked by relative change, South Africa rose most, from 3.6 percent in 2001 to 11.2 percent in 2024 (+211.11%). In percentage points the largest rise is Nigeria at +13.5 points, reaching 22.2 percent in 2024. Rises from low bases dominate the relative ranking, which is why this page keeps point changes beside percentages throughout.",
    tableCaption:
      "Undernourishment change from first to latest reading, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change in undernourishment, highest first.",
    sections: [
      {
        heading: "Rises that mean different things",
        paragraphs: [
          "South Africa leads the relative ranking at +211.11%, moving from 3.6 percent to 11.2 percent. In points, Nigeria rose most at +13.5 points to 22.2 percent in 2024. A rise from a very low base and a rise at an already high level are different events with different meanings, and the two rankings separate them: the percentage column rewards the first, the points column rewards the second.",
          "Countries that appear at the top of both rankings deserve the closest reading, because their rise is large in relative and absolute terms at once. Countries appearing in only one ranking should be read with the base effect in mind before any alarm is attached to their name."
        ]
      },
      {
        heading: "Modelled rises need corroboration",
        paragraphs: [
          "Because this series is modelled from food supply accounts and distribution assumptions, a rise can arrive through revised supply estimates or population denominators as well as through real deterioration. Conflict-affected countries are exactly where supply data are weakest and revisions largest, so their recorded rises carry the widest uncertainty.",
          "That uncertainty argues for reading direction over magnitude. A recorded rise tells us the modelled estimate moved up between vintages of observation; it does not measure how many additional people went hungry in any single year, which short-run consumption surveys would be needed to establish."
        ]
      },
      {
        heading: "What a rise cannot tell you",
        paragraphs: [
          "Prevalence rising does not identify its channel. Import prices, domestic harvests, conflict displacement, and income collapses all surface in the same modelled percentage, and this dataset contains none of those drivers. Naming a cause for a specific country's rise from this series alone would be invention.",
          "It also cannot say whether the rise is current. Latest readings in this set run to 2024, so some recorded rises describe windows that have already closed. The table's year columns are part of the finding, not decoration."
        ]
      }
    ],
    caveats: [
      "Relative rises from low first readings are magnified by the percentage formula; point changes are shown beside them for that reason.",
      "The series is modelled by the FAO; rises can reflect revised supply estimates as well as real deterioration.",
      "First readings span from 2001 onward, so windows differ in length and era between countries.",
      "Countries at the published floor in early readings can only record rises or stay flat, which biases the top of this ranking.",
      "No causal claim is made about why prevalence rose in any country.",
      "Values are rounded to at most three decimals as held in the FAO undernourishment source series behind every row.",
      "The set holds the 55 countries with a usable series here."
    ],
    definitions: [
      { term: "Prevalence of undernourishment", meaning: "Share of the population below minimum dietary energy requirements, estimated by the FAO and published through the World Bank." },
      { term: "Change %", meaning: "Latest minus first, divided by the first reading and expressed as a percentage." },
      { term: "Percentage points", meaning: "The arithmetic difference between two percentages." }
    ],
    cannotAnswer: [
      "Which groups inside a rising country absorbed the deterioration.",
      "Whether a recorded rise came from real conditions or revised estimates.",
      "What is happening now in countries whose latest reading is several years old."
    ],
    wouldChange: [
      "Rapid consumption surveys in crisis-affected countries beside the modelled series.",
      "Subnational prevalence to locate where rises concentrate.",
      "A newer FAO vintage with revised supply accounts."
    ]
  },
  {
    slug: "remittances-the-latest-picture",
    eyebrow: "Migration money · 57 countries",
    title: "Money Sent Home: Remittances as a Share of GDP",
    description:
      "Latest personal remittances received as a share of GDP across 57 countries, from 32.312 percent in Nepal (2025) down to 0.027 percent in Saudi Arabia (2025).",
    h1: "How large are remittances next to the whole economy?",
    shortAnswer:
      "The largest latest share in this set is 32.312 percent of GDP in Nepal (2025), and the median country records 0.914 percent. At the top of this ranking, money sent home by migrants rivals or exceeds whole categories of domestic production in importance. At the bottom, the same flow is a rounding error next to GDP, which says more about economic structure than about migration.",
    tableCaption:
      "Personal remittances received as a share of GDP, sorted by latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest remittances share, highest first.",
    figure: { src: "/images/data-stories/remittances-the-latest-picture.svg", alt: "Horizontal bars of remittances received as percent of GDP for 57 countries. Nepal is highest at 32.3 percent in 2025 and Saudi Arabia lowest near zero.", caption: "Latest remittances received as a share of GDP, sorted high to low. Source: World Bank BX.TRF.PWKR.DT.GD.ZS, retrieved December 2026.", width: 1600, height: 2966 },
    sections: [
      {
        heading: "Small economies, outsized flows",
        paragraphs: [
          "Nepal tops this ranking at 32.312 percent of GDP in 2025. Countries that reach this territory share a structure: a small domestic economy alongside a large diaspora whose earnings abroad are large relative to home output. The share is therefore as much a statement about the size of the home economy as about the volume of transfers.",
          "That denominator effect cuts both ways. A recession at home can raise the remittance share even if transfers are flat in dollar terms, because GDP falls underneath them. Reading the share as pure migrant generosity misses the arithmetic that produces it."
        ]
      },
      {
        heading: "Recorded flows, recorded channels",
        paragraphs: [
          "These values come from balance-of-payments recording of personal transfers received. Flows through informal channels are captured only partially, through estimation where statistical offices adjust for them and missed where they do not. Two countries with identical true receipts can therefore record different shares if one formalises its transfer channels and the other does not.",
          "Formalisation itself moves the series. When mobile money or bank transfers replace cash carried by travellers, recorded remittances rise without any change in what migrants actually send. Part of any long rise in this ranking is a recording story, and this page cannot separate the two parts from the share alone."
        ]
      },
      {
        heading: "What the share cannot tell you",
        paragraphs: [
          "A high share does not say how many households receive anything, how the money is spent, or whether it funds consumption, schooling, housing, or investment. Those distributional questions need household data that this macro series does not contain. It also does not say the flow is stable: remittances can fall quickly when destination-country labour markets turn.",
          "Nor does a low share mean migration is unimportant. Large economies absorb large absolute flows into small percentages of GDP. The ranking here is about macroeconomic weight at home, not about the human scale of migration."
        ]
      }
    ],
    caveats: [
      "Latest years differ by country, up to 2025 in this set.",
      "Informal transfer channels are captured only partially, so recorded shares understate true receipts where informal carriage is common.",
      "A rising share can reflect a falling GDP denominator as well as rising transfers.",
      "Formalisation of transfer channels raises recorded values without any change in underlying sending behaviour.",
      "The set holds the 57 countries with a usable series here, not every recipient country.",
      "No causal claim is made about why any country's share sits where it does.",
      "Values are rounded to at most three decimals as held in the remittance source series."
    ],
    definitions: [
      { term: "Personal remittances received", meaning: "Personal transfers received from abroad, recorded in balance-of-payments statistics and expressed here as a share of GDP." },
      { term: "Share of GDP", meaning: "Remittances divided by gross domestic product, multiplied by one hundred. A denominator-driven measure as well as a flow measure." },
      { term: "Latest reading", meaning: "The most recent year held for that country in this series." }
    ],
    cannotAnswer: [
      "How many households receive remittances, or how they spend them.",
      "How much moves through informal channels outside recorded statistics.",
      "Whether a high share reflects migrant generosity or a small, shocked denominator."
    ],
    wouldChange: [
      "Household-level receipt and spending data beside the macro share.",
      "Bilateral corridor data showing where transfers originate.",
      "Formal-versus-informal channel splits for the largest recipients."
    ]
  },
  {
    slug: "remittances-who-moved-fastest",
    eyebrow: "Migration money · 57 countries",
    title: "Rising Lifelines: Where Remittance Shares Grew Fastest",
    description:
      "First-to-latest moves in remittances received as a share of GDP across 57 countries. The largest relative rise is in Tanzania, from a near-zero first reading that inflates the percentage.",
    h1: "Where did remittances grow fastest as a share of the economy?",
    shortAnswer:
      "Ranked by relative change, Tanzania moved most, from 0.001 percent of GDP in 1978 to 1.418 percent in 2024 (an extreme relative rise from a near-zero base). In percentage points the largest rise is Nepal at +30.814 points, and the largest fall is Turkiye at -3.979 points. As with every share series, each move mixes what happened to transfers with what happened to GDP underneath them.",
    tableCaption:
      "Remittance share change from first to latest reading, sorted by relative change, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by relative change in remittance share, highest first.",
    sections: [
      {
        heading: "Numerator stories and denominator stories",
        paragraphs: [
          "Tanzania leads the relative ranking from a near-zero base, from 0.001 percent of GDP in 1978 to 1.418 percent in 2024. The largest point rise belongs to Nepal at +30.814 points. A share can rise because transfers grew, because GDP shrank, or because both happened at once, and the three cases have opposite welfare meanings that this single column cannot separate.",
          "Crises make the denominator story common: remittances often hold up or rise in dollar terms when a home economy contracts, so the share spikes precisely when households are under most stress. A rising share in a crisis year is therefore not good news wearing statistical clothing."
        ]
      },
      {
        heading: "Recording changes masquerade as growth",
        paragraphs: [
          "When migrants shift from cash carriage to bank and mobile-money channels, recorded remittances rise even if sent amounts are unchanged. Countries that formalised transfer channels during the window measured here will show recorded growth that is partly a measurement migration. The series cannot split real growth from formalisation growth.",
          "Exchange-rate and balance-of-payments revisions add a second measurement layer. Large recorded moves between distant surveys should be corroborated with corridor-level or central-bank sources before being quoted as behavioural change."
        ]
      },
      {
        heading: "What the fastest moves cannot tell you",
        paragraphs: [
          "A fast-rising share does not say recipient households became better off in proportion. If the rise is denominator-driven, households receiving the same dollars are poorer in every other respect. If it is formalisation-driven, nothing material changed at the kitchen table at all. Only a numerator-verified rise supports a welfare reading, and verification needs the dollar series beside the share.",
          "Nor does speed predict persistence. Transfer shares built on temporary labour demand abroad can reverse with destination-country cycles. The latest reading in the table is a position, not a trajectory guarantee."
        ]
      }
    ],
    caveats: [
      "Share moves mix transfer changes with GDP denominator changes; the two cannot be separated from this series alone.",
      "Formalisation of transfer channels raises recorded values without any change in amounts sent.",
      "First readings span from 1970 onward, so windows differ in length and era.",
      "Relative change magnifies moves from very small starting shares; point changes are shown beside it.",
      "Informal flows are captured only partially and unevenly across countries and years.",
      "No causal claim is made about why any country's share moved.",
      "Values are rounded to at most three decimals as held in the remittance source series behind every row."
    ],
    definitions: [
      { term: "Personal remittances received", meaning: "Recorded personal transfers from abroad as a share of GDP." },
      { term: "Change %", meaning: "The point change expressed relative to the first reading, shown as a percentage." },
      { term: "Denominator effect", meaning: "Movement in a share caused by the denominator (GDP) changing rather than the flow itself." }
    ],
    cannotAnswer: [
      "Whether recipient households received more money, or recorded more of the same money.",
      "How much of a rise is formalisation rather than growth in sending.",
      "Whether the new share level will persist."
    ],
    wouldChange: [
      "Remittance levels in US dollars beside shares, to separate numerator from denominator.",
      "Channel-split data on formal versus informal transfers.",
      "Destination-country labour indicators for the main corridors."
    ]
  },
  {
    slug: "forest-area-the-latest-picture",
    eyebrow: "Land and forests · 57 countries",
    title: "How Much of the Land Is Forest? The Latest Picture",
    description:
      "Latest forest area as a share of land across 57 countries, from 74.155 percent in Finland (2024) to 0.004 percent in Egypt, Arab Rep. (2024).",
    h1: "How much of each country's land is actually forest?",
    shortAnswer:
      "Latest forest shares in this set run from 0.004 percent in Egypt, Arab Rep. (2024) to 74.155 percent in Finland (2024), with a median of 31.819 percent. The ranking is dominated by geography and climate: countries that are mostly desert, tundra, or dense farmland sit at the bottom regardless of policy, which is why the companion story on falls from peak carries the change information.",
    tableCaption:
      "Forest area as a share of land area, sorted by latest reading, highest first. Each row shows its own first and latest year.",
    sortLabel: "Sorted by latest forest share, highest first.",
    sections: [
      {
        heading: "Geography sets the ceiling",
        paragraphs: [
          "Finland records the highest latest share at 74.155 percent in 2024. At the other end, Egypt, Arab Rep. records 0.004 percent in 2024, a desert economy where the share measures scarcity of suitable land rather than effort. Between those poles sits the median country at 31.819 percent.",
          "A share-of-land ranking therefore rewards countries whose climate grows trees easily and penalises those whose does not. It is a description of land cover, not a league table of environmental virtue, and this page does not present it as one."
        ]
      },
      {
        heading: "Share is not area, and area is not health",
        paragraphs: [
          "Because the denominator is total land area, a small country can outrank a large one while holding far fewer hectares of forest. Absolute forest area would rank these countries almost in reverse. Neither ranking is wrong; they answer different questions, and quoting the share ranking as if it were about total forest wealth would be a category error.",
          "The share also cannot distinguish old-growth from plantation forest, or dense canopy from sparse woodland counted under the same land-use definition. Two countries at the same share can hold forests of very different ecological content, which this single percentage cannot express."
        ]
      },
      {
        heading: "What the latest share cannot tell you",
        paragraphs: [
          "A high latest share does not mean forest is stable or growing; decline is measured in the companion story. A low share does not mean a country is deforesting now; it may have converted its land long ago. Level and change are different questions and this page answers only the first.",
          "It also cannot tell you about carbon, biodiversity, or timber value. Area share is the bluntest forest statistic there is, useful as a starting map and insufficient as a verdict."
        ]
      }
    ],
    caveats: [
      "Latest years differ by country, up to 2024 in this set.",
      "Interim years in this annual series are estimated between infrequent forest assessments, so smooth paths partly reflect interpolation.",
      "The share does not distinguish natural forest from plantations, or dense from sparse canopy under the land-use definition.",
      "Small countries can rank high on share while holding little absolute forest area.",
      "The set holds the 57 countries with a usable series here, not every country.",
      "No causal claim is made about why any country's share sits where it does.",
      "Values are rounded to at most three decimals as held in the forest source series."
    ],
    definitions: [
      { term: "Forest area share", meaning: "Forest land area as a percentage of total land area, from FAO assessments published through the World Bank." },
      { term: "Latest reading", meaning: "The most recent year held for that country in this series." },
      { term: "Median of the set", meaning: "The middle latest value among countries in this sample, not a world average." }
    ],
    cannotAnswer: [
      "Whether a country's forest is growing, shrinking, or merely reclassified.",
      "How much carbon or biodiversity the forest holds.",
      "How large the forest is in absolute hectares."
    ],
    wouldChange: [
      "Absolute forest area beside the share, for size context.",
      "Natural forest versus plantation splits.",
      "Canopy density or biomass measures beside area share."
    ]
  },
  {
    slug: "forest-area-where-it-fell",
    eyebrow: "Land and forests · 57 countries",
    title: "Where Forest Cover Fell Furthest From Its Peak",
    description:
      "Countries ranked by fall in forest area share from their own peak reading. The largest fall belongs to Myanmar, from 60.009 percent in 1990 to 41.958 percent in 2024.",
    h1: "Which countries lost the most forest share from their peak?",
    shortAnswer:
      "The largest fall from peak in this set belongs to Myanmar: from 60.009 percent in 1990 to 41.958 percent in 2024, a fall of 18.051 points. By first-to-latest change the largest fall is Myanmar at -18.051 points. Distance from peak and change over the held window disagree wherever a country's peak sits inside its window, which is why both numbers stay in the table.",
    tableCaption:
      "Fall from peak forest share to the latest reading, sorted by fall from peak, highest first. Peak year is shown there as the peak reading's year.",
    sortLabel: "Sorted by fall from peak, highest first.",
    figure: { src: "/images/data-stories/forest-area-where-it-fell.svg", alt: "Dumbbell chart from peak to latest forest area share for 57 countries, sorted by fall from peak. Myanmar shows the largest fall among the labelled rows.", caption: "Peak (grey) to latest (blue) forest area share, sorted by fall from peak. Source: World Bank AG.LND.FRST.ZS, retrieved December 2026.", width: 1600, height: 2966 },
    sections: [
      {
        heading: "Peak distance is not the same as recent loss",
        paragraphs: [
          "Myanmar tops this ranking with a fall of 18.051 points from its peak of 60.009 percent in 1990 to 41.958 percent in 2024. A peak measured decades ago makes a large distance almost automatic for any country that converted forest early: the fall accumulates over the whole modern era, not over recent policy.",
          "By first-to-latest change, the largest fall is Myanmar at -18.051 points. Where peak and first reading coincide, the two rankings agree. Where they do not, this page is measuring two different histories and says so in the table rather than forcing one ranking to do both jobs."
        ]
      },
      {
        heading: "Net share hides gross churn",
        paragraphs: [
          "Forest area share is a net concept: gains from planting and regrowth offset losses from clearing in the same number. A country can record a modest net fall while clearing large old-growth areas and planting smaller new ones, or record stability while both flows are large. The net share cannot distinguish those worlds, and neither can this page.",
          "Reclassification adds a second layer. Changes in forest definitions between assessment rounds can move a country's share without a single tree changing. Interpolated interim years smooth those breaks into gradual slopes that look like measured annual change."
        ]
      },
      {
        heading: "What a fall cannot tell you",
        paragraphs: [
          "A fall from peak does not identify its driver. Agricultural expansion, logging, urban growth, fire, and reclassification all land in the same column, and the drivers have opposite policy readings. It also cannot say whether the fall has stopped: the latest reading is a level, and the companion slope into it is held in the note series behind each row.",
          "Nor does a stable share guarantee stable forest quality. Area can hold while composition degrades, which this area-only metric is blind to by construction."
        ]
      }
    ],
    caveats: [
      "Fall from peak depends on when each country's peak occurred; peaks from decades ago inflate distance mechanically.",
      "Interim annual values are estimated between infrequent forest assessments, so smooth paths partly reflect interpolation.",
      "Net share change conceals gross losses and gains occurring simultaneously.",
      "Definition or classification changes between assessments can move the share without physical change on the ground.",
      "The set holds the 57 countries with a usable series here.",
      "No causal claim is made about why any country's forest share fell.",
      "Values are rounded to at most three decimals as held in the forest source series behind every row."
    ],
    definitions: [
      { term: "Peak reading", meaning: "The highest forest area share recorded for that country in its held series, with its year shown in the table." },
      { term: "Fall from peak", meaning: "Peak share minus latest share, in percentage points." },
      { term: "Forest area share", meaning: "Forest land as a percentage of total land area, from FAO assessments published through the World Bank." }
    ],
    cannotAnswer: [
      "Whether losses were natural forest or plantations, gross or net of regrowth.",
      "Whether the fall is continuing, stopped, or reversed after the latest reading.",
      "What carbon or biodiversity consequences the fall carried."
    ],
    wouldChange: [
      "Gross loss and gross gain reported separately beside net share.",
      "Natural forest area beside total forest area.",
      "Annual remote-sensing series to replace interpolated assessments."
    ]
  },
  {
    slug: "learning-adjusted-years-the-latest-picture",
    eyebrow: "Human capital · 58 countries",
    title: "Years in School vs Years of Learning: The Latest Picture",
    description:
      "Latest learning-adjusted years of school across 58 countries, from 12.813 years in Singapore (2020) to 4.336 years in Uganda (2020).",
    h1: "How many years of learning does a child actually get?",
    shortAnswer:
      "Latest learning-adjusted years in this set run from 4.336 years in Uganda (2020) to 12.813 years in Singapore (2020), with a median of 9.8 years. The measure already discounts time sat in classrooms by how much students demonstrably learn there, which is why it is usually far below raw years of schooling for the same country.",
    tableCaption:
      "Learning-adjusted years of school, sorted by latest benchmark, highest first. Each row shows its own first and latest benchmark year.",
    sortLabel: "Sorted by latest learning-adjusted years, highest first.",
    figure: { src: "/images/data-stories/learning-adjusted-years-the-latest-picture.svg", alt: "Dumbbell chart of learning-adjusted years of school from first to latest HCI benchmark for 58 countries. Singapore leads at 12.8 years and Uganda is lowest at 4.3.", caption: "First (grey) to latest (blue) learning-adjusted years by country, sorted by latest value. Benchmark years differ by country; see the table. Source: World Bank HD.HCI.LAYS, retrieved December 2026.", width: 1600, height: 3014 },
    sections: [
      {
        heading: "Seat time is not learning time",
        paragraphs: [
          "Singapore records 12.813 learning-adjusted years in 2020, the highest in this set, while Uganda records 4.336 years in 2020. The median country sits at 9.8 years. That spread is far wider than any plausible spread in nominal years of schooling, because the adjustment multiplies years enrolled by a learning-quality factor derived from harmonised test scores.",
          "A country can therefore expand schooling for years while its learning-adjusted measure barely moves, if test performance does not follow enrolment. This series is built to expose exactly that gap between attendance and learning."
        ]
      },
      {
        heading: "Benchmarks, not annual readings",
        paragraphs: [
          "Learning-adjusted years are published for benchmark rounds rather than every year, and latest benchmarks in this set run from 2020 to 2020. A country whose latest benchmark is older describes the learning conditions of that round, not the present classroom.",
          "Harmonisation across different international assessments is also a modelling step. Scores from different testing programmes are placed on a common scale by the Human Capital Project before the adjustment is computed, so small differences between neighbouring rows partly reflect linking choices, not only classroom reality."
        ]
      },
      {
        heading: "What adjusted years cannot tell you",
        paragraphs: [
          "The measure averages learning quality over a whole cohort's expected schooling. It cannot say which subjects, regions, or income groups drive a country's value, and it cannot detect a sharp recent deterioration between benchmarks. Pandemic-era learning losses that postdate a country's latest benchmark are simply absent from its row.",
          "It also cannot rank teaching quality on its own. Socioeconomic composition of the tested cohort moves harmonised scores for reasons outside school control, which this single adjusted number folds in without separation."
        ]
      }
    ],
    caveats: [
      "Benchmark years differ by country; latest readings run from 2020 to 2020 in this set.",
      "Harmonised test scores link different international assessments onto one scale; linking choices affect small differences between countries.",
      "The measure adjusts expected schooling by learning outcomes and is not a count of years attended.",
      "Countries missing a usable benchmark series are excluded, leaving 58 in the set.",
      "Post-benchmark shocks such as pandemic school closures are not reflected in rows whose latest benchmark predates them.",
      "No causal claim is made about why any country's adjusted years sit where they do.",
      "Values are rounded to at most three decimals as held in the human-capital source series."
    ],
    definitions: [
      { term: "Learning-adjusted years of school", meaning: "Expected years of schooling discounted by harmonised learning outcomes, published by the World Bank Human Capital Project." },
      { term: "Benchmark", meaning: "A Human Capital Project round (2010, 2017, 2018, or 2020) at which the measure is computed for a country." },
      { term: "Latest reading", meaning: "The most recent benchmark held for that country, in the year shown in the table." }
    ],
    cannotAnswer: [
      "How learning changed since a country's latest benchmark round.",
      "Which subjects or regions drive a country's adjusted value.",
      "How much of a gap is school quality versus student background composition."
    ],
    wouldChange: [
      "A post-pandemic benchmark round for every country in the set.",
      "Subject-specific adjusted years, such as reading-only measures.",
      "Distributional splits of learning outcomes within countries."
    ]
  },
  {
    slug: "learning-adjusted-years-and-gdp-per-capita",
    eyebrow: "Human capital and income · 47 countries with both series",
    title: "Learning, Not Just Schooling: Adjusted Years Beside GDP per Capita",
    description:
      "Latest learning-adjusted years against GDP per capita for 47 countries. Singapore leads learning at 12.813 years (2020), while Ireland leads income at 131,592.462 constant 2015 US dollars (2025).",
    h1: "Does richer mean more learning per year of schooling?",
    shortAnswer:
      "In this paired set, Singapore records the most learning-adjusted years at 12.813 in 2020, and Uganda the fewest at 4.336 in 2020. The highest GDP per capita belongs to Ireland at 131,592.462 constant 2015 US dollars in 2025, with learning-adjusted years of 11.595. Income level and adjusted learning rise together broadly, but the countries that turn schooling into learning most efficiently are not simply the richest ones in the table.",
    tableCaption:
      "Learning-adjusted years beside GDP per capita (constant 2015 US$), first and latest benchmarks for both series where held.",
    sortLabel: "Sorted by latest learning-adjusted years, highest first.",
    figure: { src: "/images/data-stories/learning-adjusted-years-and-gdp-per-capita.svg", alt: "Scatter of learning-adjusted years of school against GDP per capita on a log scale. Singapore leads learning at 12.8 years; labelled extremes mark the highest GDP and lowest learning values.", caption: "Latest learning-adjusted years against GDP per capita (constant 2015 US$, log scale) for countries with both series. Sources: World Bank HD.HCI.LAYS and NY.GDP.PCAP.KD, retrieved December 2026." },
    sections: [
      {
        heading: "Income buys schooling more easily than learning",
        paragraphs: [
          "The scatter above places each country once, GDP per capita on a logarithmic horizontal axis against learning-adjusted years vertically. Singapore leads the learning axis at 12.813 years in 2020, while the income axis is led by Ireland at 131,592.462 constant 2015 US dollars in 2025, whose own learning-adjusted value is 11.595 years. Upper-income countries cluster high on both axes, yet several sit well below the learning leaders at similar incomes, which is the efficiency variation this pairing exists to show.",
          "At the bottom, Uganda combines the fewest adjusted years at 4.336 in 2020 with low income per capita, so schooling quantity and learning quality constrain each other there. No single axis describes that position; the pair is required."
        ]
      },
      {
        heading: "Why the pair is stricter than either series",
        paragraphs: [
          "GDP per capita measures output per person without asking how it was produced or distributed. Learning-adjusted years measure the human capital stock schooling actually delivers. A resource-rich economy can post very high income per capita with middling learning conversion, while an economy investing heavily in school quality can post learning values above its income peers. Reading either series alone would miss one half of that sentence.",
          "The pairing also disciplines causal language. Rich countries can afford more schooling, so part of the association runs from income to learning inputs. Better learning can also raise future income. This cross-section at latest benchmarks cannot separate those directions, and this page does not pretend otherwise."
        ]
      },
      {
        heading: "What the pairing cannot tell you",
        paragraphs: [
          "Benchmark years for learning and the latest GDP year rarely coincide, so each dot mixes periods. A country whose learning benchmark predates a schooling reform will be plotted with the old learning value against newer income, understating current conversion in whichever direction the reform moved it.",
          "Harmonisation choices behind learning-adjusted years also travel into the scatter unchanged. Linking different international assessments onto one scale is modelling, and countries tested by different programmes at different times carry linking uncertainty that the point positions do not show."
        ]
      }
    ],
    caveats: [
      "Only countries with both series are plotted; the paired set holds 47 countries.",
      "Learning benchmarks and GDP years differ within each row, so a dot mixes readings from different periods.",
      "GDP per capita is in constant 2015 US dollars; the horizontal axis is logarithmic.",
      "Harmonised test-score linking across assessment programmes affects small vertical differences between countries.",
      "Post-benchmark learning shocks are absent from rows whose latest benchmark predates them.",
      "No causal claim is made in either direction between income and learning.",
      "Values are rounded to at most three decimals as held in the human-capital source series behind every row."
    ],
    definitions: [
      { term: "Learning-adjusted years of school", meaning: "Expected years of schooling discounted by harmonised learning outcomes, from the World Bank Human Capital Project." },
      { term: "GDP per capita, constant 2015 US$", meaning: "Total output divided by population in inflation-adjusted US dollars." },
      { term: "Paired set", meaning: "Countries holding both series. Countries missing either are excluded and counted in the pairing note." }
    ],
    cannotAnswer: [
      "Whether income growth causes learning gains, or the reverse, in any country here.",
      "How learning changed after each country's latest benchmark.",
      "Which subjects drive a country's adjusted value."
    ],
    wouldChange: [
      "A common benchmark year for learning and income across the set.",
      "Subject-specific learning measures beside the headline adjusted years.",
      "Within-country paths over successive benchmarks beside the cross-section."
    ]
  }
];

export type Story = StoryNarrative & { data: GeneratedStory };

const storyCache = new Map<string, Story | undefined>();

export function getStory(slug: string): Story | undefined {
  if (!storyCache.has(slug)) {
    const narrative = storyNarratives.find((story) => story.slug === slug);
    const data = generatedStories[slug];
    storyCache.set(slug, narrative && data ? { ...narrative, data } : undefined);
  }
  return storyCache.get(slug);
}

let allStoriesCache: Story[] | null = null;

export function allStories(): Story[] {
  allStoriesCache ??= storyNarratives
    .map((narrative) => getStory(narrative.slug))
    .filter((story): story is Story => story !== undefined);
  return allStoriesCache;
}
