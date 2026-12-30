import { HomePortfolio } from "@/components/home-portfolio";
import { getPublishedProjects } from "@/lib/cms";

export default async function HomePage() {
  const projects = await getPublishedProjects();

  return <HomePortfolio projects={projects} />;
}
