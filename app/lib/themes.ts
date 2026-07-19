export type Theme = {
  id: string;
  swatchBg: string;
  ring: string;
};

export const THEMES: Theme[] = [
  { id: "mono", swatchBg: "#1C1C1E", ring: "#FFFFFF" },
  { id: "cream", swatchBg: "#F5F0EA", ring: "#1C1C1E" },
  { id: "green", swatchBg: "#C9E4C5", ring: "#3F6F3F" },
  { id: "blue", swatchBg: "#C7DCEC", ring: "#3D6690" },
  { id: "tan", swatchBg: "#F0DFC9", ring: "#7A5A3C" },
  { id: "mint", swatchBg: "#C6EEE0", ring: "#1F7E64" },
  { id: "lavender", swatchBg: "#DCD6F2", ring: "#6A5DB0" },
  { id: "pink", swatchBg: "#F3CCD6", ring: "#A5405C" },
  { id: "slate", swatchBg: "#202022", ring: "#FFFFFF" },
  { id: "blue-gray", swatchBg: "#D6DCE8", ring: "#4E5C7A" },
  { id: "indigo", swatchBg: "#D6D2EE", ring: "#332C70" },
  { id: "mauve", swatchBg: "#EAD2DC", ring: "#7A4258" },
];
