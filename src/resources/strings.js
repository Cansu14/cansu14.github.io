// The web equivalent of strings.xml.
export const strings = Object.freeze({
  projectsTitle: 'Projects',
  privateRepository: 'Private repository',
  viewCode: 'View code',
  skillsTitle: 'Skills',
  experienceTitle: 'Experience',
  educationTitle: 'Education',
  githubLink: 'GitHub',
  linkedinLink: 'LinkedIn',
  loadError: 'The page could not be loaded. Please refresh.',
  calendarLabel: (total) => `${total} GitHub contributions in the last six months`,
  calendarEmptyLabel: 'GitHub contribution calendar',
  dayTitle: (count, date) => `${count} contributions on ${date}`,
});
