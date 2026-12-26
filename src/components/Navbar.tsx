"use client";
import Link from "next/link";
import ProjectVisual from "./ProjectVisual";
import { ArrowUpRight, Asterisk, Globe2, X, BriefcaseBusiness } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { profile, projects, numberOf } from "@/data/portfolioData";
import { useRecruiter, setMode } from "@/hooks/mode";
import Brand from "./Brand";
import AskButton from "./AskButton";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";

const links = ["projects", "about", "skills", "experience", "education", "contact"];
function Clock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" });
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 15000);
    return () => clearInterval(interval);
  }, []);
  return <span className="clock mono"><Globe2 size={16} /> {profile.location} <span>{time} IST</span></span>;
}
function AssistantLauncher() {
  const path = usePathname();
  const compact = useRecruiter(), reduce = useReducedMotion();
  const [floating, setFloating] = useState(true);
  useEffect(() => {
    const hero = document.querySelector(".hero");
    if (!hero || compact) return;
    // Keep the moving labels clear on phones with a short viewport.
    const short = matchMedia("(max-width: 720px) and (max-height: 820px)");
    let inView = false;
    const update = () => setFloating(inView && !short.matches);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio > .4;
      update();
    }, { threshold: .4 });
    observer.observe(hero);
    short.addEventListener("change", update);
    return () => { observer.disconnect(); short.removeEventListener("change", update) };
  }, [path, compact]);
  const docked = path !== "/" || compact || !floating;
  return <LazyMotion features={domAnimation}>
    <m.div className="ask-button" data-docked={docked}
      whileHover={docked || reduce ? undefined : { y: -4 }}
      whileTap={compact || reduce ? undefined : { scale: .97 }}>
      <AskButton />
    </m.div>
  </LazyMotion>;
}

export default function Navbar() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const recruiter = useRecruiter();
  const path = usePathname();
  const router = useRouter();
  useEffect(() => { dialog.current?.close() }, [path]);
  function change(value: boolean) {
    if (value === recruiter) return;
    setMode(value);
    if (path !== "/") router.push("/");
    else {
      if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }
  return <header>
    <nav className="wrap bar" aria-label="Main">
      <Link className="brand" href="/#top" aria-label="Anand Bajpai home"><Brand /></Link>
      <Clock />
      <AssistantLauncher />
      <div className="switch" role="group" aria-label="Experience mode">
        <button aria-pressed={!recruiter} onClick={() => change(false)}><Asterisk className="star" size={18} strokeWidth={2.8} />Creative</button>
        <button aria-pressed={recruiter} onClick={() => change(true)}><BriefcaseBusiness size={14} />Recruiter</button>
      </div>
      <button className="menu-toggle" ref={trigger} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>Menu <span /></button>
    </nav>
    <dialog className="menu" ref={dialog} aria-label="Portfolio menu" onClose={() => trigger.current?.focus({ preventScroll: true })}>
      <div className="wrap">
        <div className="bar"><Brand /><button className="close" onClick={() => dialog.current?.close()}>Close <X /></button></div>
        <div className="menu-body">
          <nav aria-label="Sections">
            {links.map((item, i) => <Link style={{ animationDelay: i * 40 + "ms" }} href={"/#" + item} key={item} onClick={() => dialog.current?.close()}>
              <small className="mono">{numberOf(i)}</small>{item === "projects" ? "Selected work" : item}<ArrowUpRight />
            </Link>)}
          </nav>
          <div className="menu-side">
            <Link href={"/work/" + projects[0].slug} onClick={() => dialog.current?.close()}>
              <div className={projects[0].slug}><div className="project-shot"><ProjectVisual project={projects[0]} /></div></div>
              <span>{projects[0].title} <ArrowUpRight size={17} /></span>
            </Link>
            <a className="pill" href={profile.resume} target="_blank" rel="noopener">Resume <ArrowUpRight size={18} /></a>
          </div>
        </div>
      </div>
    </dialog>
    <noscript><div className="wrap">{links.map(item => <a key={item} href={"/#" + item}>{item} </a>)}</div></noscript>
  </header>;
}
