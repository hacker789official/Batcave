import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectCaseStudy } from "@/components/project-case-study";
import { getPublishedProject, getPublishedProjects } from "@/lib/cms";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  const projects = await getPublishedProjects();
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.data.description,
    openGraph: {
      title: `${project.title} — Batcave project file`,
      description: project.data.description,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProject(slug);

  if (!project) notFound();

  return <ProjectCaseStudy project={project} />;
}
