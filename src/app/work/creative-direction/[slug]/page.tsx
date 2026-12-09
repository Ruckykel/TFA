import type { Metadata } from "next";
import { ProjectPage, projectMetadata, projectParams } from "../../../../components/projects/ProjectPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("creative-direction");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("creative-direction", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage service="creative-direction" slug={(await params).slug} />;
}
