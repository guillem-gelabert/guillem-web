import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { SmearHeadingProvider } from "@/components/smear-heading/smear-heading-provider";
import { rootMetadata } from "@/lib/metadata";
import { humane } from "../fonts/humane";
import { ibmPlexMono } from "../fonts/ibm-plex-mono";
import { jost } from "../fonts/jost";
import { yore } from "../fonts/yore";
import { articleForSlug } from "./article";
import "../globals.css";

type ArticleParams = Promise<{ slug: string }>;

export const viewport: Viewport = { viewportFit: "cover" };

export async function generateMetadata({ params }: { params: ArticleParams }): Promise<Metadata> {
  const { slug } = await params;
  const article = await articleForSlug(slug);
  if (!article) return {};

  return {
    ...rootMetadata(article.frontmatter.lang),
    robots: { index: false },
  };
}

export default async function ArticleLayout({ children, params }: {
  children: React.ReactNode;
  params: ArticleParams;
}) {
  const { slug } = await params;
  const article = await articleForSlug(slug);
  if (!article) notFound();

  return (
    <html lang={article.frontmatter.lang} className={`${humane.variable} ${ibmPlexMono.variable} ${jost.variable} ${yore.variable}`}>
      <body>
        <SmearHeadingProvider>{children}</SmearHeadingProvider>
      </body>
    </html>
  );
}
