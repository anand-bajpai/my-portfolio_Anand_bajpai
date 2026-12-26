import { profile } from "../data/portfolioData";

export default function About() {
  return <section className="wrap" id="about">
    <h2>About me</h2>
    <div className="about-copy"><p>{profile.summary}</p><p>{profile.opportunity}</p></div>
  </section>;
}
