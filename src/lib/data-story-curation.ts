import type { Story } from "./data-stories";
import { storyThumbs } from "./story-thumbs";

/**
 * A small front door for the 100 story archive. Each featured story shows a
 * different analytical move. The method labels describe how the story is
 * built, not a result, so they do not add claims beyond the story itself.
 */
export const featuredStoryMethods: { slug: string; method: string }[] = [
  { slug: "extreme-poverty-who-cut-it-fastest", method: "Base effect" },
  { slug: "renewable-electricity-share-what-it-measures", method: "Denominator shift" },
  { slug: "gdp-per-capita-who-moved-fastest", method: "Currency distortion" },
  { slug: "life-expectancy-the-2021-setback", method: "Shock and recovery" },
  { slug: "maternal-mortality-who-moved-fastest", method: "Small-base percentages" },
  { slug: "hospital-beds-and-aging", method: "Two series, not a cause" }
];

const familyTopics: Record<string, string> = {
  poverty: "Poverty",
  "life-exp": "Health",
  maternal: "Health",
  dpt: "Health",
  beds: "Health",
  "health-spend": "Health",
  "gdp-pc": "Economy",
  "hh-cons": "Economy",
  "hh-cons-pc": "Economy",
  exports: "Economy",
  imports: "Economy",
  inflation: "Economy",
  unemployment: "Labour",
  labour: "Labour",
  business: "Business",
  renewables: "Energy",
  "power-pc": "Energy",
  "energy-pc": "Energy",
  "elec-access": "Energy",
  fertility: "Demography",
  pop65: "Demography",
  population: "Demography",
  urban: "Demography"
};

export const storyTopics = [
  "Economy",
  "Health",
  "Energy",
  "Demography",
  "Labour",
  "Business",
  "Poverty"
] as const;

export const storyLenses = [
  "Latest snapshot",
  "Relative change",
  "Peak and latest",
  "Two indicators"
] as const;

export type StoryLens = (typeof storyLenses)[number];

/** The dominant analytical move in a story, read from its own sort label. */
export function storyLens(story: Story): StoryLens {
  if (story.data.pairFamily) return "Two indicators";
  const label = story.sortLabel.toLowerCase();
  if (label.includes("peak") || label.includes("drop")) return "Peak and latest";
  if (label.includes("relative")) return "Relative change";
  return "Latest snapshot";
}

export function storyTopic(story: Story): string {
  return familyTopics[story.data.family] ?? "Economy";
}

/** Only the fields the filter needs. Full narratives stay on the server. */
export type StoryItem = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  topic: string;
  lens: StoryLens;
  thumbSrc?: string;
  thumbAlt?: string;
};

export function storyItems(stories: Story[]): StoryItem[] {
  return stories.map((story) => ({
    slug: story.slug,
    eyebrow: story.eyebrow,
    title: story.title,
    description: story.description,
    topic: storyTopic(story),
    lens: storyLens(story),
    thumbSrc: storyThumbs[story.slug]?.src,
    thumbAlt: storyThumbs[story.slug]?.alt
  }));
}

export function featuredStories(stories: Story[]): { story: Story; method: string }[] {
  const bySlug = new Map(stories.map((story) => [story.slug, story]));
  return featuredStoryMethods.flatMap(({ slug, method }) => {
    const story = bySlug.get(slug);
    return story ? [{ story, method }] : [];
  });
}
