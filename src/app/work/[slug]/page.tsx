import { getAllCaseStudies, getCaseStudy } from "@/lib/case-studies";
import { CaseStudyLayout } from "./CaseStudyLayout";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { MDXRemote } from "next-mdx-remote/rsc";
import {
  CaseImage,
  CaseVideo,
  Callout,
  MetricRow,
  DiagramEmbed,
  ImageCarousel,
  MDXh1,
  MDXh2,
  MDXh3,
  MDXp,
  MDXul,
  MDXol,
  MDXImg,
} from "@/components/MDXComponents";
import { MonocoreArchitecture } from "@/components/MonocoreArchitecture";
import remarkGfm from "remark-gfm";

const mdxComponents = {
  MonocoreArchitecture,
  CaseImage,
  CaseVideo,
  Callout,
  MetricRow,
  DiagramEmbed,
  ImageCarousel,
  h1: MDXh1,
  h2: MDXh2,
  h3: MDXh3,
  p: MDXp,
  ul: MDXul,
  ol: MDXol,
  img: MDXImg,
};

interface Props {
  params: { slug: string };
}

export async function generateStaticParams() {
  const studies = getAllCaseStudies();
  // Achievers has a dedicated page with its interactive case study.
  return studies
    .filter((study) => study.slug !== "achievers-saas")
    .map((study) => ({ slug: study.slug }));
}

function getPageCaseStudy(slug: string) {
  const study = getCaseStudy(slug);
  if (slug !== "microsoft-saas" || !study) return study;

  const monocore = getCaseStudy("monocore");
  if (!monocore) return study;

  return {
    content: monocore.content,
    meta: {
      ...monocore.meta,
      slug: study.meta.slug,
      title: study.meta.title,
      hero_image: study.meta.hero_image,
    },
  };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = getPageCaseStudy(params.slug);
  if (!study) return { title: "Not Found" };

  return {
    title: `${study.meta.title} — Portfolio`,
    description: study.meta.description,
  };
}

export default function CaseStudyPage({ params }: Props) {
  const study = getPageCaseStudy(params.slug);
  if (!study) notFound();

  return (
    <CaseStudyLayout meta={study.meta}>
      <MDXRemote
        source={study.content}
        components={mdxComponents}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </CaseStudyLayout>
  );
}
