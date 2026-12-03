// The sections of the guides, in the order the side menu lists them. A
// section shows up once a guide belongs to it; its name is in the
// dictionaries (guides.sections).
export const GUIDE_SECTIONS = ["selfhost"] as const;

export type GuideSection = (typeof GUIDE_SECTIONS)[number];
