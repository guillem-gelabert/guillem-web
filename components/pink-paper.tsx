import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import type { ComponentPropsWithoutRef, ComponentType, ReactNode } from "react";
import { sourceSerif4 } from "@/app/fonts/source-serif-4";
import { PinkPaperLede } from "@/components/pink-paper-lede";
import { Prose } from "@/components/prose";
import type { CostAside } from "@/lib/asides";
import type { Locale } from "@/lib/content";
import { formatPostDate } from "@/lib/locales";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./pink-paper.css";

// Theme: pink-paper. A post set as a newspaper front page: salmon paper, a
// small-caps top bar closed by a double rule, a bold display-serif headline,
// justified columns opening with a lead photo and a bold byline, and a
// sidebar box on the right.
// Colours and type live in pink-paper.css, scoped to .pp.


/**
 * MDX overrides that open the post's first paragraph with the byline in
 * bold — author and date, as a newspaper sets them — as real text in that
 * paragraph rather than generated content. A fresh closure per render, and
 * the paragraphs render in document order, so `first` is the first one.
 */
function bylineComponents(locale: Locale, date: string): MDXComponents {
  let first = true;
  const byline = `${SITE_NAME}, ${formatPostDate(date, locale)} —`;
  return {
    a: ArticleLink,
    p({ children, ...props }) {
      const lead = first;
      first = false;
      return (
        <p {...props}>
          {lead ? (
            <>
              <strong className="pp-byline">{byline}</strong>{" "}
            </>
          ) : null}
          {children}
        </p>
      );
    },
  };
}

function ArticleLink({ children, href, ...props }: ComponentPropsWithoutRef<"a">) {
  const url = href && URL.canParse(href) ? new URL(href) : undefined;
  const external = url && (url.protocol === "http:" || url.protocol === "https:") && url.origin !== SITE_URL.origin;

  return (
    <a {...props} href={href}>
      {children}
      {external ? <span className="pp-external-icon" aria-hidden="true">{"\u00a0"}↗</span> : null}
    </a>
  );
}

export function PinkPaperArticle({
  locale,
  backLabel,
  backHrefLang,
  kicker,
  title,
  standfirst,
  meta,
  lead,
  date,
  aside,
  post: Post,
}: {
  locale: Locale;
  backLabel: string;
  backHrefLang?: string;
  kicker?: string;
  title: string;
  /** Omitted when the post sets hideStandfirst. */
  standfirst?: string;
  /** The post's PostMeta line: date and language links. */
  meta: ReactNode;
  lead?: { src: string; alt: string; caption?: string; captionUrl?: string };
  /** The post's ISO date, for the byline. */
  date: string;
  /** The boxed aside under the story (front-matter `aside`). */
  aside?: CostAside;
  /** The compiled post; rendered here so its first paragraph gets the byline. */
  post: ComponentType<{ components?: MDXComponents }>;
}) {
  return (
    <main className={`pp ${sourceSerif4.variable}`}>
      <div className="pp-top">
        <Link href="/" hrefLang={backHrefLang} className="pp-back">
          {backLabel}
        </Link>
        {kicker ? <p className="pp-kicker">{kicker}</p> : null}
        <div className="pp-meta">{meta}</div>
      </div>

      <div className="pp-sheet">
        <article className="pp-main">
          <h1 className="pp-headline">{title}</h1>
          {standfirst ? <p className="pp-standfirst">{standfirst}</p> : null}
          <PinkPaperLede>
            <Prose>
              {lead ? (
                <figure className="pp-figure">
                  {/* eslint-disable-next-line @next/next/no-img-element -- no `sharp` at runtime; see components/portrait.tsx */}
                  <img src={lead.src} alt={lead.alt} width={640} height={640} />
                  {lead.caption ? (
                    <figcaption>
                      {lead.captionUrl ? <ArticleLink href={lead.captionUrl}>{lead.caption}</ArticleLink> : lead.caption}
                    </figcaption>
                  ) : null}
                </figure>
              ) : null}
              <Post components={bylineComponents(locale, date)} />
              {aside?.stepsInArticle ? <Mechanism aside={aside} className="pp-mechanism" /> : null}
            </Prose>
          </PinkPaperLede>
        </article>
        {aside && (!aside.stepsInArticle || aside.formula || !aside.glossary) ? (
          <CostSidebar aside={aside} />
        ) : null}
        {aside?.glossary ? (
          <section className="pp-box pp-box-glossary">
            <h2 className="pp-box-heading">{aside.glossary.heading}</h2>
            <TermList terms={[...aside.terms, ...aside.glossary.terms]} />
          </section>
        ) : null}
      </div>
    </main>
  );
}

function CostSidebar({ aside }: { aside: CostAside }) {
  const { formula, glossary, terms } = aside;

  return (
    <aside className="pp-sidebar">
      {aside.stepsInArticle ? null : <Mechanism aside={aside} className="pp-box pp-box-steps" />}
      {formula || !glossary ? (
        <section className="pp-box pp-box-costs">
          {formula ? (
            <p className="pp-formula">
              <span className="pp-formula-term">{formula.total}</span>
              <span className="pp-formula-sign">=</span>
              <span className="pp-formula-term">{formula.fixed}</span>
              <span className="pp-formula-sign">+</span>
              <span className="pp-formula-term">{formula.variable}</span>
            </p>
          ) : null}
          {glossary ? null : <TermList terms={terms} />}
        </section>
      ) : null}
    </aside>
  );
}

function Mechanism({ aside, className }: { aside: CostAside; className: string }) {
  return (
    <section className={className}>
      {aside.stepsHeading ? <h2 className="pp-box-heading">{aside.stepsHeading}</h2> : null}
      <ol>
        {aside.steps.map((step) =>
          typeof step === "string" ? (
            <li key={step}>{step}</li>
          ) : (
            <li key={step.before}>
              {step.before}
              <a href={`#${step.termId}`}>{step.label}</a>
              {step.after}
            </li>
          ),
        )}
      </ol>
    </section>
  );
}

function TermList({ terms }: { terms: CostAside["terms"] }) {
  return (
    <dl className="pp-terms">
      {terms.map(({ term, text, id, lands }) => (
        <div key={term}>
          <dt id={id} tabIndex={id ? -1 : undefined}>{term}</dt>
          <dd>
            {text}
            {lands ? (
              <>
                {" "}
                <strong>{lands}</strong>
              </>
            ) : null}
          </dd>
        </div>
      ))}
    </dl>
  );
}
