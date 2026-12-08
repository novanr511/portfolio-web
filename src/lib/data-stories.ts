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
};

export type GeneratedStory = {
  slug: string;
  family: string;
  unitLabel: string;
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
          "The largest absolute falls belong to India (48.3 points) and Viet Nam (16.0 points). Their windows are long, from 1983 and 2008 respectively, so part of each fall predates any recent policy."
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
      "No cause is attributed to any change.",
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
      { term: "Share of total", meaning: "The denominator is total output, so the figure depends on non-renewable generation as much as on renewables." }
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
    h1: "Who is aging fastest, and who starts from where?",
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
      "All rows cover 2018 to 2025, so the years are comparable.",
      "The share is a reported population ratio, not a projection.",
      "No cause is attributed to the rise.",
      "A share can rise because young people leave, not only because people live longer.",
      "Seven years cannot show demographic momentum; in many countries the share will keep rising long after 2025.",
      "The dependency ratio and labour force participation are different measures.",
      "Population estimates may be revised."
    ],
    definitions: [
      { term: "Population aged 65 and above", meaning: "The share of the total population aged 65 or older, as reported by the source." },
      { term: "Level and speed", meaning: "Level is the share at one date. Speed is the percent change in the share over the window." }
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
      { term: "Peak", meaning: "The highest annual rate in the window, not the highest price level." }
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
  }
];

export type Story = StoryNarrative & { data: GeneratedStory };

export function getStory(slug: string): Story | undefined {
  const narrative = storyNarratives.find((story) => story.slug === slug);
  const data = generatedStories[slug];
  return narrative && data ? { ...narrative, data } : undefined;
}

export function allStories(): Story[] {
  return storyNarratives
    .map((narrative) => getStory(narrative.slug))
    .filter((story): story is Story => story !== undefined);
}
