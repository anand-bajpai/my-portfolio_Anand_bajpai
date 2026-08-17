import { useEffect, useRef, useState } from "react";
import HeroScene from "./HeroScene";
import { profile } from "../data/portfolioData";
import "../styles/Hero.css";

const profileObj = {
  name: profile.name,
  role: "Full Stack Software Engineer",
  stack: ["React", "Node.js", "Express", "MongoDB"],
  location: "Noida, India",
  status: "open_to_work",
};

function syntaxHighlight(json: string) {
  const escaped = json.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return escaped.replace(
    /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
    (match) => {
      let cls = "json-num";
      if (/^"/.test(match)) {
        cls = /:$/.test(match) ? "json-key" : "json-str";
      }
      return `<span class="${cls}">${match}</span>`;
    }
  );
}

export default function Hero() {
  const outputRef = useRef<HTMLDivElement>(null);
  const [latency, setLatency] = useState("—");

  useEffect(() => {
    const jsonString = JSON.stringify(profileObj, null, 2);
    const highlighted = syntaxHighlight(jsonString);
    let idx = 0;
    let interval: number;

    const timeout = window.setTimeout(() => {
      interval = window.setInterval(() => {
        idx++;
        if (outputRef.current) {
          outputRef.current.textContent = jsonString.slice(0, idx);
        }
        if (idx >= jsonString.length) {
          window.clearInterval(interval);
          if (outputRef.current) {
            outputRef.current.innerHTML = highlighted + '<span class="cursor" />';
          }
          setLatency((Math.random() * 40 + 18).toFixed(0) + "ms");
        }
      }, 14);
    }, 500);

    return () => {
      window.clearTimeout(timeout);
      window.clearInterval(interval);
    };
  }, []);

  return (
    <header className="hero wrap">
      <div className="hero-grid">
        <div>
          <div className="eyebrow">
            <span className="badge">● OPEN TO WORK</span>
            <span>{profile.location}</span>
          </div>
          <h1>
            {profile.name}
            <br />
            builds <span className="accent">full-stack</span> products,
            <br />
            end to end.
          </h1>
          <p className="lead">{profile.summary}</p>
          <div className="cta-row">
            <a href="#projects" className="btn btn-primary">
              View projects →
            </a>
            <a href={`mailto:${profile.email}`} className="btn btn-ghost">
              Get in touch
            </a>
          </div>
        </div>

        <div className="terminal">
          <div className="terminal-visual">
            <HeroScene />
          </div>
          <div className="terminal-bar">
            <div className="terminal-dot" style={{ background: "#F87171" }} />
            <div className="terminal-dot" style={{ background: "#FBBF24" }} />
            <div className="terminal-dot" style={{ background: "#5EEAD4" }} />
            <span className="t-title">GET /api/profile</span>
          </div>
          <div className="terminal-body">
            <div className="terminal-line">
              <span className="method">GET</span> /api/profile HTTP/1.1
            </div>
            <div className="terminal-line">Host: anandbajpai.dev</div>
            <div className="terminal-line" style={{ marginBottom: 14 }}>
              Authorization: Bearer •••••••••
            </div>
            <div className="terminal-line">
              <span className="status">200 OK</span> · <span>{latency}</span>
            </div>
            <div id="json-output" ref={outputRef} />
          </div>
        </div>
      </div>
    </header>
  );
}
