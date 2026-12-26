import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolioData";
import Brand from "./Brand";

export default function Contact() {
  return <footer id="contact">
    <div className="wrap">
      <div className="foot-top"><Brand /><span className="available mono">{profile.availability}</span></div>
      <h2>Let’s build<br />something<br />meaningful<span>.</span></h2>
      <div className="foot-links">
        <a href={"mailto:" + profile.email}>{profile.email}<ArrowUpRight /></a>
        <a href={profile.linkedin}>LinkedIn <ArrowUpRight /></a>
        <a href={profile.github}>GitHub <ArrowUpRight /></a>
        <a href={profile.resume}>Resume <ArrowUpRight /></a>
        <a href="#top">Back to top <ArrowUp /></a>
      </div>
      <p className="mono">© 2026 {profile.name} · {profile.location}</p>
    </div>
  </footer>
}
