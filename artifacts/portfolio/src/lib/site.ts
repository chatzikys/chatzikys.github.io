import { getProjectBySlug, getProjects } from './projects';

export const SITE = {
  name: 'Stefanos Chatzikyriakou',
  url: 'https://chatzikys.github.io',
  /** Public contact address. While this is empty, no email is shown anywhere on the site or CV. */
  email: 'chatzikyriakoustefanos@gmail.com' as string,
  linkedin: 'https://www.linkedin.com/in/stefanos-chatzikyriakou/',
  cv: '/Stefanos-Chatzikyriakou-CV.pdf',
};

export interface PageMeta {
  title: string;
  description: string;
}

const pages: Record<string, PageMeta> = {
  '/': {
    title: `${SITE.name} | Electrical Engineering, Power Systems`,
    description:
      'Electrical & Computer Engineering student at Aristotle University of Thessaloniki with hands-on experience in electrical installations, panel building and medium-voltage substations.',
  },
  '/about': {
    title: `About | ${SITE.name}`,
    description:
      'Background, recent work and interests of Stefanos Chatzikyriakou, Electrical & Computer Engineering student in Thessaloniki.',
  },
  '/projects': {
    title: `Projects | ${SITE.name}`,
    description:
      'Electrical panel projects by Stefanos Chatzikyriakou: motor control and residential distribution boards, with photos and schematics.',
  },
  '/resume': {
    title: `Resume | ${SITE.name}`,
    description:
      'Experience, education and technical skills of Stefanos Chatzikyriakou. Download the CV as a PDF.',
  },
};

/** Every page that gets its own HTML file at build time. */
export function getRoutes(): string[] {
  return [...Object.keys(pages), ...getProjects().map((p) => `/projects/${p.slug}`)];
}

export function getPageMeta(location: string): PageMeta {
  const path = location.replace(/\/+$/, '') || '/';
  if (pages[path]) return pages[path];

  const project = path.startsWith('/projects/') && getProjectBySlug(path.slice('/projects/'.length));
  if (project) {
    return { title: `${project.title} | ${SITE.name}`, description: project.description };
  }
  return { title: `Page not found | ${SITE.name}`, description: 'This page does not exist.' };
}
