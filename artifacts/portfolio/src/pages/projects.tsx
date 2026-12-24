import { Link, useRoute } from 'wouter';
import { getProjects, getProjectBySlug, type Project } from '@/lib/projects';
import ReactMarkdown, { type Components } from 'react-markdown';
import { ArrowLeft } from 'lucide-react';

const captionClass = 'mt-2 text-sm leading-snug text-muted-foreground';

const markdownComponents: Components = {
  // A figure can't sit inside a paragraph. Photos written on consecutive lines sit side by side.
  p: ({ node, children }) => {
    const images = node?.children.filter((child) => child.type === 'element' && child.tagName === 'img') ?? [];
    if (images.length === 0) return <p>{children}</p>;
    return images.length > 1 ? (
      <div className="not-prose grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 my-8 [&_img]:w-full [&_img]:h-72 [&_img]:object-cover">{children}</div>
    ) : (
      <div className="not-prose my-8">{children}</div>
    );
  },
  // Schematics are too detailed to read inline, so each image opens at full size.
  // The Markdown image title is the caption: ![what it shows](/projects/name.png "Caption")
  img: ({ src, alt, title }) => (
    <figure>
      <a href={src} target="_blank" rel="noreferrer">
        <img src={src} alt={alt ?? ''} loading="lazy" className="border border-border" />
      </a>
      {title && <figcaption className={captionClass}>{title}</figcaption>}
    </figure>
  ),
};

function Facts({ project }: { project: Project }) {
  return (
    <p className="text-sm text-muted-foreground">
      {project.date}
      {project.status !== 'Complete' && <span className="ml-3 bg-signal text-foreground px-2 py-0.5">{project.status}</span>}
    </p>
  );
}

function ProjectPage({ project }: { project: Project }) {
  return (
    <div>
      <Link href="/projects" className="inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4 mb-8">
        <ArrowLeft className="w-4 h-4" /> Back to projects
      </Link>

      <header className="grid grid-cols-1 md:grid-cols-[1fr_400px] gap-10 lg:gap-16 items-center border-b border-border pb-12 mb-10">
        <div>
          <Facts project={project} />
          <h1 className="text-4xl sm:text-5xl font-bold mt-3 mb-5 tracking-tight leading-[1.05]">{project.title}</h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">{project.description}</p>
          <p className="mt-6 text-sm text-muted-foreground">{project.tags.join(', ')}</p>
          {project.reports.length > 0 && (
            <div className="mt-8">
              <h2 className="font-semibold">Full reports (PDF, in Greek)</h2>
              <ul className="mt-2 space-y-2">
                {project.reports.map(({ label, file }) => (
                  <li key={file}>
                    <a href={file} className="font-medium text-primary underline underline-offset-4 hover:text-foreground">{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
        {project.image && (
          <figure>
            <a href={project.image} target="_blank" rel="noreferrer">
              <img src={project.image} alt={project.imageAlt || project.title} className="w-full h-auto" />
            </a>
            {project.imageCaption && <figcaption className={captionClass}>{project.imageCaption}</figcaption>}
          </figure>
        )}
      </header>

      <article className="prose max-w-3xl pb-12 prose-p:text-muted-foreground prose-li:text-muted-foreground prose-li:marker:text-primary prose-headings:text-foreground prose-headings:font-bold prose-headings:tracking-tight prose-a:text-primary prose-strong:text-foreground">
        <ReactMarkdown components={markdownComponents}>{project.content}</ReactMarkdown>
      </article>
    </div>
  );
}

function ProjectCard({ project, heading: Heading = 'h3' }: { project: Project; heading?: 'h3' | 'h4' }) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className="group grid grid-cols-1 md:grid-cols-[400px_1fr] bg-card border border-border hover:border-foreground transition-colors"
    >
      {project.image && (
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          className={`w-full h-72 md:h-[400px] ${project.imageFit === 'contain' ? 'object-contain bg-white p-4' : 'object-cover'}`}
        />
      )}
      <div className="p-6 sm:p-10 flex flex-col justify-center">
        <Facts project={project} />
        <Heading className="text-2xl sm:text-3xl font-bold tracking-tight mt-2 mb-4 group-hover:underline underline-offset-4 decoration-signal decoration-[3px]">
          {project.title}
        </Heading>
        <p className="text-lg text-muted-foreground leading-relaxed">{project.description}</p>
        <p className="mt-6 text-sm text-muted-foreground">{project.tags.join(', ')}</p>
      </div>
    </Link>
  );
}

const projects = getProjects().filter((project) => project.category === 'project');
const coursework = getProjects().filter((project) => project.category === 'coursework');
// Courses follow their newest project.
const courses = [...new Set(coursework.map((project) => project.course || 'Other coursework'))].map((name) => ({
  name,
  projects: coursework.filter((project) => (project.course || 'Other coursework') === name),
}));

export default function Projects() {
  const [match, params] = useRoute('/projects/:slug');

  if (match && params.slug) {
    const project = getProjectBySlug(params.slug);
    if (project) return <ProjectPage project={project} />;
    return (
      <div className="flex flex-col items-start justify-center min-h-[50vh] space-y-4">
        <h1 className="text-3xl font-bold">Project not found</h1>
        <Link href="/projects" className="text-primary underline underline-offset-4">
          Back to projects
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-10">Projects</h1>
      <div className="space-y-10">
        {projects.map((project) => <ProjectCard key={project.slug} project={project} />)}
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mt-20 mb-10">Coursework</h2>
      <div className="space-y-14">
        {courses.map((course) => (
          <section key={course.name}>
            <h3 className="text-xl sm:text-2xl font-semibold text-primary mb-5">{course.name}</h3>
            <div className="space-y-6">
              {course.projects.map((project) => <ProjectCard key={project.slug} project={project} heading="h4" />)}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
