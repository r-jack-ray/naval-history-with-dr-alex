import type { SiteSegment, SiteTopic } from "./archive-data.js";

type Note = Pick<SiteSegment, "slug" | "videoId" | "topics" | "title" | "start" | "youtubeUrl">;
type Topic = Pick<SiteTopic, "slug" | "title" | "summary">;

interface Introduction {
  topicSlug: string;
  segmentSlug: string;
  videoId: string;
  question: string;
  preview: string;
}

// Editorial choices stay fixed when the chronological lists change.
export const topicIntroductions: readonly Introduction[] = [
  {
    topicSlug: "aircraft-carriers",
    segmentSlug: "why-mobile-airfields-still-matter",
    videoId: "HEn31l-ytcM",
    question: "Why are aircraft carriers still useful if planes can refuel in flight?",
    preview: "A carrier gives aircraft a place at sea to land for maintenance and fresh weapons.",
  },
  {
    topicSlug: "alternate-history",
    segmentSlug: "qa-building-an-alternate-history-question",
    videoId: "s007CsDFHq0",
    question: "How do you start a naval ‘what if’ story?",
    preview: "Choose a ship cancelled under a treaty and work backwards to find what would have had to change for it to survive.",
  },
  {
    topicSlug: "anti-submarine-warfare",
    segmentSlug: "convoy-survival-not-submarine-tally",
    videoId: "lqdy5kihAPs",
    question: "How could an aircraft protect a convoy without sinking a submarine?",
    preview: "In the 1920s, forcing a submarine to dive could slow it down enough for merchant ships to pass out of reach.",
  },
  {
    topicSlug: "battleships",
    segmentSlug: "battleship-armour-definition",
    videoId: "YTjublb6z_g",
    question: "What makes a big warship a battleship?",
    preview: "One test is whether its armour can withstand hits from guns as powerful as its own.",
  },
  {
    topicSlug: "destroyers",
    segmentSlug: "destroyer-screening-through-line",
    videoId: "--l6rRIfksQ",
    question: "How does a destroyer protect other ships?",
    preview: "A destroyer can screen the fleet by attacking a threat before it reaches the ships it guards.",
  },
  {
    topicSlug: "force-structure",
    segmentSlug: "fleet-availability-and-force-planning",
    videoId: "WNO3OIeZi4M",
    question: "Why might a navy need twelve cruisers to keep four ready?",
    preview: "A larger fleet lets some ships stop for repairs while others stay on duty, even if the navy loses a ship.",
  },
  {
    topicSlug: "naval-aviation",
    segmentSlug: "carrier-launch-systems-and-wind-over-deck",
    videoId: "1cL-NgRcHfA",
    question: "Why do aircraft carriers turn into the wind?",
    preview: "More air flowing over the deck helps heavily loaded aircraft take off, even when the ship has launch equipment.",
  },
  {
    topicSlug: "naval-gunnery",
    segmentSlug: "battleship-fire-control-predicted-point",
    videoId: "L-YxAsIDEmk",
    question: "How did a battleship aim at a moving ship?",
    preview: "Both ships kept moving while the shells were in flight, so crews used mechanical computers to predict where the target would be when the shells arrived.",
  },
  {
    topicSlug: "naval-logistics",
    segmentSlug: "naval-logistics-needs-hubs-and-replenishment",
    videoId: "XkQLnAFpvng",
    question: "How does a fleet get supplies far from home?",
    preview: "Supply ships can carry goods from a naval base to warships at sea, while a visit to port gives crews time to rest and make repairs.",
  },
  {
    topicSlug: "naval-procurement",
    segmentSlug: "standardised-warship-production-unit-costs",
    videoId: "eEkCotZdAOY",
    question: "Why can the next warship cost less to build?",
    preview: "When a navy orders more ships to the same design, it can reuse the design work and training facilities it has already paid for.",
  },
  {
    topicSlug: "royal-navy",
    segmentSlug: "qa-why-britains-navy-endured",
    videoId: "D5-1NgIz6sQ",
    question: "Why did Britain keep investing in the Royal Navy?",
    preview: "One explanation is that Britain saw its fleet as its first line of defence, while France depended more on its army.",
  },
  {
    topicSlug: "ship-design",
    segmentSlug: "lexington-class-speed-versus-protection",
    videoId: "yTd3PgOisek",
    question: "How much armour does a warship need?",
    preview: "Compare the planned Lexington battlecruisers with HMS Hood to see why a ship’s job matters when deciding how much protection to give it.",
  },
  {
    topicSlug: "us-navy",
    segmentSlug: "panama-canal-and-two-ocean-navy",
    videoId: "VZKlWlkvvfw",
    question: "What if the Panama Canal had never been built?",
    preview: "The US Navy might have needed separate fleets to defend the Atlantic and Pacific coasts much earlier.",
  },
  {
    topicSlug: "world-war-ii",
    segmentSlug: "bruships-242-convoy-battleship-chase-roles",
    videoId: "BrLZBOzHPEM",
    question: "Why would a battleship stay with a convoy instead of chasing an enemy ship?",
    preview: "Slower battleships usually guarded merchant ships while faster battleships chased German raiders.",
  },
];

export function resolveIntroductions(
    choices: readonly Introduction[],
    findSegment: (slug: string) => Note | undefined,
    topics: ReadonlyMap<string, Topic>,
) {
  const introductions = new Map<string, { note: Note; question: string; preview: string }>();
  for (const { topicSlug, segmentSlug, videoId, question, preview } of choices) {
    if (introductions.has(topicSlug)) throw new Error(`Duplicate introduction for ${topicSlug}.`);
    const note = findSegment(segmentSlug);
    if (!note || note.videoId !== videoId) {
      throw new Error(`Expected time note ${segmentSlug} in video ${videoId}.`);
    }
    if (!topics.has(topicSlug) || !note.topics.some((ref) => ref.slug === topicSlug)) {
      throw new Error(`Expected topic ${topicSlug} on time note ${segmentSlug}.`);
    }
    introductions.set(topicSlug, { note, question, preview });
  }
  return introductions;
}

export function resolveGuideTerms(note: Pick<SiteSegment, "topics">, topics: ReadonlyMap<string, Topic>) {
  return note.topics.flatMap(({ slug }) => {
    const topic = topics.get(slug);
    if (!topic) throw new Error(`Unknown time note topic ${slug}.`);
    return topic.summary?.trim() ? [topic] : [];
  });
}
