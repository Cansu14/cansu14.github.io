import { safeUrl } from '../../core/safeUrl.js';

export function toProfile(dto) {
  return {
    ...dto,
    initials: dto.name.split(' ').map((part) => part[0]).join(''),
    githubUrl: safeUrl(dto.githubUrl),
    linkedinUrl: safeUrl(dto.linkedinUrl),
    projects: dto.projects.map((project) => ({ ...project, url: safeUrl(project.url) })),
  };
}
