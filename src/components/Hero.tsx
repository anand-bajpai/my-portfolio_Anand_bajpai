import { ArrowDown, ArrowDownRight, ArrowUpRight, Download } from "lucide-react";
import { profile } from "@/data/portfolioData";
import Sculpture from "./Sculpture";
import { posterRoute } from "@/scene/circuit";

export default function Hero() {
  return <section className="hero wrap" aria-label="Introduction">
    <div className="hero-body">
      <div className="hero-text">
        <div className="eyebrow mono"><span className="signal" aria-hidden="true"><i /><i /><i /><i /><i /></span> Engineering in motion</div>
        <h1 aria-label={profile.name}><span className="name">ANAND</span>{" "}<span className="name">BAJPAI<span className="period">.</span></span></h1>
        <div className="role"><strong>{profile.role}</strong><span>{profile.focus}</span></div>
        <div className="recruit-summary">
          <p>{profile.summary} {profile.opportunity}</p>
          <div className="direct"><a href={"mailto:" + profile.email}>{profile.email}</a><a href={profile.linkedin}>LinkedIn ↗</a><a href={profile.github}>GitHub ↗</a></div>
        </div>
        <div className="actions">
          <a className="pill solid" href="#projects">View work <ArrowDownRight size={19} /></a>
          <a className="pill" href={profile.resume} target="_blank" rel="noopener">Resume <Download size={17} /></a>
          <a className="only-recruit" href="#experience">Experience <ArrowUpRight size={18} /></a>
        </div>
      </div>
      <Sculpture poster={posterRoute()} />
    </div>
    <div className="hero-tail mono">
      <a href="#projects"><span className="circle"><ArrowDown size={17} /></span>Scroll to explore</a>
      <span className="available">{profile.availability}</span>
    </div>
  </section>
}
