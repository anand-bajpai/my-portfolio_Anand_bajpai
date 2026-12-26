import portfolio from "./portfolio.json";
export const { profile, projects, archive, education, certifications, experience, skillGroups } = portfolio;
export type Project = (typeof projects)[number];
export function numberOf(index: number) { return String(index + 1).padStart(2, "0"); }
