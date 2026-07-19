export type SubjectStyle = {
  icon: string;
  watermark: string;
  bg: string;
  border: string;
};

const NEUTRAL_BG = ["#F2F1EC", "#EEF1EC", "#F1F0EC", "#EFF1EF"];
const NEUTRAL_BORDER = "#D8D8D3";

const RULES: {
  keywords: string[];
  icon: string;
  bg?: string;
  border?: string;
}[] = [
  { keywords: ["computer", "cs ", "coding", "programming"], icon: "\u{1F4BB}", bg: "#EAEBEE", border: "#C9CAD1" },
  { keywords: ["grammar"], icon: "\u270F\uFE0F", bg: "#FBEEEC", border: "#E7B9B2" },
  { keywords: ["history", "geography", "social studies"], icon: "\u{1F3DB}\uFE0F" },
  { keywords: ["homeroom", "advisory"], icon: "\u{1F338}" },
  { keywords: ["math", "algebra", "geometry", "calc"], icon: "\u270D\uFE0F" },
  { keywords: ["music", "band", "choir", "orchestra"], icon: "\u{1F3B5}" },
  { keywords: ["pe", "physical education", "gym", "fitness"], icon: "\u2708\uFE0F", bg: "#DCEAF3", border: "#AFCBDE" },
  { keywords: ["reading", "literature"], icon: "\u{1F4D6}" },
  { keywords: ["recitation", "speech", "debate"], icon: "\u{1F5E3}\uFE0F" },
  { keywords: ["science", "biology", "chem", "physics"], icon: "\u{1F52C}" },
  { keywords: ["spanish", "language", "french", "mandarin"], icon: "\u{1F9D1}" },
  { keywords: ["spelling"], icon: "\u{1F524}", bg: "#F1ECF7", border: "#CBB9E2" },
  { keywords: ["visual arts", "art", "paint", "draw"], icon: "\u{1F3A8}" },
  { keywords: ["vocabulary"], icon: "\u{1F337}", bg: "#F8F1E4", border: "#DFC69C" },
  { keywords: ["writing", "composition", "english"], icon: "\u{1F33C}" },
];

export function getSubjectStyle(courseName: string, index: number): SubjectStyle {
  const lower = courseName.toLowerCase();
  for (const rule of RULES) {
    const hit = rule.keywords.find((k) => lower.includes(k));
    if (hit) {
      return {
        icon: rule.icon,
        watermark: hit.split(" ")[0].toUpperCase(),
        bg: rule.bg || NEUTRAL_BG[index % NEUTRAL_BG.length],
        border: rule.border || NEUTRAL_BORDER,
      };
    }
  }
  return {
    icon: "\u{1F4DA}",
    watermark: courseName.split(" ")[0].toUpperCase(),
    bg: NEUTRAL_BG[index % NEUTRAL_BG.length],
    border: NEUTRAL_BORDER,
  };
}
