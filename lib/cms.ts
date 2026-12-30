import { createCms } from "v0-cms";
import config from "@/v0-cms.config";

export const cms = createCms({ config });

export async function getPublishedProjects() {
  const projects = await cms.getEntries("projects");

  return projects
    .filter((project) => project.data.status === "published")
    .sort((left, right) => left.data.order - right.data.order);
}

export async function getPublishedProject(slug: string) {
  const project = await cms.getEntry("projects", slug);

  if (!project || project.data.status !== "published") {
    return null;
  }

  return project;
}

export type PublishedProject = Awaited<ReturnType<typeof getPublishedProjects>>[number];
