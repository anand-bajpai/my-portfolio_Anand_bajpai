"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import ProjectVisual from "./ProjectVisual";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { projects, archive, numberOf, profile } from "../data/portfolioData";

export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  function move(i: number) {
    const el = track.current;
    if (!el) return;
    const item = el.children[i] as HTMLElement;
    if (item) el.scrollTo({ left: item.offsetLeft, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }
  return <section id="projects" className="wrap">
    <div className="section-title"><h2>Selected work<span>.</span></h2>
      <div className="pager">
        <span aria-live="polite" className="mono">{numberOf(current)} / {numberOf(projects.length - 1)}</span>
        <button className="circle" aria-label="Previous project" disabled={!current} onClick={() => move(current - 1)}><ArrowLeft /></button>
        <button className="circle" aria-label="Next project" disabled={current === projects.length - 1} onClick={() => move(current + 1)}><ArrowRight /></button>
      </div>
    </div>
    <nav aria-label="Choose a project" className="project-index">
      {projects.map((p, i) => <button type="button" key={p.slug} aria-pressed={i === current}
        aria-controls={"project-" + p.slug} onClick={() => move(i)}>
        <span className="mono">{numberOf(i)}</span>{p.slug === "amul" ? "Amul Distributor" : p.title}
      </button>)}
    </nav>
    <nav aria-label="Jump to a project" className="project-jumps">
      {projects.map((p, i) => <a key={p.slug} href={"#project-" + p.slug}>
        <span className="mono">{numberOf(i)}</span>{p.slug === "amul" ? "Amul Distributor" : p.title}
      </a>)}
    </nav>
    <div className="track" ref={track} role="region" aria-label="Project gallery" tabIndex={0}
      onKeyDown={e => { if (e.currentTarget.scrollWidth <= e.currentTarget.clientWidth) return; if (e.key === "ArrowRight" || e.key === "ArrowLeft") { e.preventDefault(); move(current + (e.key === "ArrowRight" ? 1 : -1)) } }}
      onScroll={e => {
        const box = e.currentTarget;
        const index = Array.from(box.children).findIndex(el => Math.abs((el as HTMLElement).offsetLeft - box.scrollLeft) < box.clientWidth * .5);
        if (index !== -1) setCurrent(index);
      }}>
      {projects.map((p, i) => <article id={"project-" + p.slug} aria-labelledby={"title-" + p.slug} className={"project " + p.slug} key={p.slug}>
        <Link className="project-shot" href={"/work/" + p.slug} data-cursor="View project" aria-label={"View " + p.title + " case study"}
          onPointerMove={e => {
            if (e.pointerType !== "mouse") return;
            const el = e.currentTarget, rect = el.getBoundingClientRect();
            el.style.setProperty("--rx", ((e.clientX - rect.left) / rect.width - .5) * 6 + "deg");
            el.style.setProperty("--ry", ((e.clientY - rect.top) / rect.height - .5) * -6 + "deg");
          }}>
          <ProjectVisual project={p} />
        </Link>
        <div className="project-copy">
          <div className="mono"><span>{numberOf(i)}</span> / {p.type}</div>
          <h3 id={"title-" + p.slug}>{p.title}</h3>
          <p>{p.description}</p>
          <div className="stack">{p.stack.join(" · ")}</div>
          <div className="project-links">
            <Link href={"/work/" + p.slug}>View case study <ArrowUpRight size={18} /></Link>
            <a href={p.github}>GitHub <ArrowUpRight size={16} /></a>
            {p.live && <a href={p.live}>Live site <ArrowUpRight size={16} /></a>}
          </div>
        </div>
      </article>)}
    </div>
    <details className="archive"><summary>More repositories <span className="mono">({archive.length})</span><Plus /></summary>
      <div>{archive.map(([title, repo]) => <a key={repo} href={profile.github + "/" + repo}>{title}<ArrowUpRight size={16} /></a>)}</div>
    </details>
  </section>
}
