export interface Project {
  slug: string;
  title: string;
  /** Coursework, labs included, is listed in its own section of the projects page. */
  category: 'project' | 'coursework';
  /** University course that a coursework page belongs to; the projects page groups by it. */
  course: string;
  description: string;
  tags: string[];
  date: string;
  status: string;
  image: string;
  imageAlt: string;
  /** Shown under the main image on the project's own page. */
  imageCaption: string;
  /** 'contain' shows a chart or drawing whole; 'cover' crops a photo to fill the frame. */
  imageFit: 'cover' | 'contain';
  /** Full reports, linked at the top of the project's own page. */
  reports: { label: string; file: string }[];
  content: string;
}

/** Browser-safe YAML frontmatter parser (no Buffer dependency). */
function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const DELIMITER = '---';
  const trimmed = raw.trimStart();
  if (!trimmed.startsWith(DELIMITER)) return { data: {}, content: raw };

  const rest = trimmed.slice(3);
  const end = rest.indexOf('\n---');
  if (end === -1) return { data: {}, content: raw };

  const yamlBlock = rest.slice(0, end).trim();
  const content = rest.slice(end + 4).trimStart();

  const data: Record<string, unknown> = {};
  for (const line of yamlBlock.split('\n')) {
    const colon = line.indexOf(':');
    if (colon === -1) continue;
    const key = line.slice(0, colon).trim();
    const val = line.slice(colon + 1).trim();
    // Handle YAML arrays: `tags: [a, b]` or `tags: [a,b]`
    if (val.startsWith('[') && val.endsWith(']')) {
      data[key] = val
        .slice(1, -1)
        .split(',')
        .map((s) => s.trim().replace(/^['"]|['"]$/g, ''))
        .filter(Boolean);
    } else {
      data[key] = val.replace(/^['"]|['"]$/g, '');
    }
  }
  return { data, content };
}

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];

/** Sort key for "Aug 2023", "Aug 2025 – Sep 2025" or "Aug 2025 – Present": the end of the period. */
function endTime(date: string): number {
  if (/present/i.test(date)) return Number.MAX_SAFE_INTEGER;
  const last = [...date.matchAll(/(?:([a-z]{3})[a-z]*\s+)?(\d{4})/gi)].pop();
  if (!last) return 0;
  return Number(last[2]) * 12 + Math.max(0, MONTHS.indexOf((last[1] ?? '').toLowerCase()));
}

const projectFiles = import.meta.glob('../content/projects/*.md', { query: '?raw', import: 'default', eager: true });

export function getProjects(): Project[] {
  const projects = Object.entries(projectFiles).map(([path, rawContent]): Project => {
    // Extract slug from path
    const slug = path.split('/').pop()?.replace('.md', '') || '';

    // Parse frontmatter (browser-safe, no gray-matter/Buffer)
    const { data, content } = parseFrontmatter(rawContent as string);
    
    return {
      slug,
      title: typeof data.title === 'string' ? data.title : 'Untitled',
      category: data.category === 'coursework' ? 'coursework' : 'project',
      course: typeof data.course === 'string' ? data.course : '',
      description: typeof data.description === 'string' ? data.description : '',
      tags: Array.isArray(data.tags) ? data.tags.filter((tag): tag is string => typeof tag === 'string') : [],
      date: typeof data.date === 'string' ? data.date : '',
      status: typeof data.status === 'string' ? data.status : 'Unknown',
      image: typeof data.image === 'string' ? data.image : '',
      imageAlt: typeof data.imageAlt === 'string' ? data.imageAlt : '',
      imageCaption: typeof data.imageCaption === 'string' ? data.imageCaption : '',
      imageFit: data.imageFit === 'contain' ? 'contain' : 'cover',
      // Each one is written as "Label | /projects/file.pdf"
      reports: (Array.isArray(data.reports) ? data.reports : []).map((report: string) => {
        const [label, file = ''] = report.split('|').map((part) => part.trim());
        return { label, file };
      }),
      content,
    };
  });

  return projects.sort((a, b) => endTime(b.date) - endTime(a.date));
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}
