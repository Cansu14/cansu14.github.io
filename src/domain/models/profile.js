/**
 * @typedef {{
 *   name: string, icon: 'pin'|'book', accent: string, url?: string | null, description: string,
 *   highlights: string[], tags: string[], isPrivate?: boolean
 * }} Project
 * @typedef {{ title: string, accent: string, items: string[] }} SkillGroup
 * @typedef {{ title: string, place: string, period: string }} Entry
 * @typedef {{
 *   name: string, initials: string, role: string, email: string,
 *   linkedinUrl: string, githubUrl: string,
 *   skillGroups: SkillGroup[], projects: Project[], experience: Entry[], education: Entry[]
 * }} Profile
 */
export {};
