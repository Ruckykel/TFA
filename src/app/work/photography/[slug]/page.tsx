import type { Metadata } from "next";
import { ProjectPage, projectMetadata, projectParams } from "../../../../components/projects/ProjectPage";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("photography");
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return projectMetadata("photography", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ProjectPage service="photography" slug={(await params).slug} />;
}
