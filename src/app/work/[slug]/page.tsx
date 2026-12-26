import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, numberOf } from "@/data/portfolioData";
import Brand from "@/components/Brand";
import AskButton from "@/components/AskButton";

type Props = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => projects.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find(p => p.slug === slug);
  return { title: project?.title, description: project?.description };
}
export default async function Case({ params }: Props) {
  const { slug } = await params;
  const i = projects.findIndex(p => p.slug === slug);
  if (i < 0) notFound();
  const p = projects[i], next = projects[(i + 1) % projects.length], art = p.image === "order";
  return <main id="main" className={"case wrap " + slug}>
    <div className="case-nav">
      <Link href="/#projects"><ArrowLeft size={18} />All work</Link>
      <div className="mono">Case {numberOf(i)} / {p.type}</div>
    </div>
    <h1>{p.title}<span>.</span></h1>
    <div className="case-intro">
      <p>{p.description}</p>
      <div><div className="stack">{p.stack.join(" · ")}</div>
        <div className="project-links">
          <a href={p.github}>Source <ArrowUpRight size={18} /></a>
          {p.live && <a href={p.live}>Live site <ArrowUpRight size={18} /></a>}
          {slug === "ask-anand" && <AskButton />}
        </div>
      </div>
    </div>
    <figure className="project-shot">
      <Image src={"/work/" + p.image + ".webp"} unoptimized width={art ? 800 : 1360} height={art ? 800 : 850} alt={p.alt} priority />
    </figure>
    <div className="story">
      <div className="sticky-title"><Brand /><h2>How it works</h2><p>{p.scope}</p></div>
      <div>
        <h3>The decision</h3><p>{p.decision}</p>
        <ol className="diagram" aria-label="Application flow">{p.flow.map((node, j) => <li key={node}>
          <small className="mono">{numberOf(j)}</small>{node}<i /></li>)}</ol>
        <h3>Behind the interface</h3><p>{p.detail}</p>
        {slug === "nca" && <Image src="/work/verification.webp" alt="Public NCA verification form with a certificate number input" unoptimized width={1360} height={850} />}
        <h3>What matters</h3><p>{p.takeaway}</p>
      </div>
    </div>
    <Link className="next-case" href={"/work/" + next.slug}><span className="mono">Next project</span>{next.title}<ArrowRight /></Link>
  </main>
}
