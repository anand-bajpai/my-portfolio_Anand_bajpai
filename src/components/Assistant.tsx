"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { LazyMotion, domAnimation, m, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, X, RotateCw } from "lucide-react";
import { useRecruiter } from "@/hooks/mode";
import AskButton from "./AskButton";
import Brand from "./Brand";

type Answer = { answer: string; sources: { title: string; href: string }[]; method: string };
const suggestions = ["What has Anand built?", "Tell me about his internships.", "Which backend tools does he use?", "When can he join?"];
export default function Assistant() {
  const modal = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const current = useRef<AbortController | null>(null);
  const [query, setQuery] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const compact = useRecruiter(), reduce = useReducedMotion();
  async function submit(text: string) {
    const q = text.trim();
    if (!q || loading) return;
    setQuestion(q); setLoading(true); setAnswer(null); setQuery(""); setError(false);
    const controller = new AbortController();
    current.current = controller;
    const timeout = setTimeout(() => controller.abort(), 14000);
    try {
      const res = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q }), signal: controller.signal });
      if (!res.ok) throw Error();
      const data: Answer = await res.json();
      if (!data.answer || !Array.isArray(data.sources)) throw Error();
      if (current.current === controller) setAnswer(data);
    } catch { if (current.current === controller) setError(true) }
    finally { clearTimeout(timeout); if (current.current === controller) { setLoading(false); current.current = null; input.current?.focus({ preventScroll: true }) } }
  }
  function clear() {
    current.current?.abort(); current.current = null; setLoading(false); setError(false);
    setQuestion(""); setAnswer(null); setQuery(""); input.current?.focus();
  }
  return <LazyMotion features={domAnimation}>
    <m.div tabIndex={-1} className="ask-button" whileHover={compact || reduce ? undefined : { y: -4 }} whileTap={compact || reduce ? undefined : { scale: .97 }}>
      <AskButton />
    </m.div>
    <dialog id="ask" aria-labelledby="ask-title" ref={modal} onClose={() => { if (loading) clear() }}>
      <div className="ask-top"><Brand /><h2 id="ask-title">Ask Anand AI</h2>
        <button className="circle" aria-label="Close assistant" onClick={() => modal.current?.close()}><X size={18} /></button>
      </div>
      <div className="conversation">
        {!question ? <><h3>What would you like to know?</h3>
          <p>Ask about my projects, experience or availability. Answers link to the relevant portfolio sections.</p>
          {suggestions.map(s => <button key={s} className="suggestion" onClick={() => submit(s)}>{s}<ArrowUpRight size={15} /></button>)}</> :
          <><p className="question">{question}</p>
            <div role="status" aria-live="polite">
              {loading && <p>Checking portfolio sources…</p>}
              {answer && <><p>{answer.answer}</p>
                {answer.sources.length > 0 && <div className="sources"><span className="mono">Sources</span>
                  {answer.sources.map(s => <Link key={s.href} href={s.href} onClick={() => modal.current?.close()}>{s.title}<ArrowUpRight size={15} /></Link>)}</div>}
              </>}
            </div>
            {error && <div role="alert">I couldn’t reach the portfolio service. <button onClick={() => submit(question)}>Try again</button> or <Link onClick={() => modal.current?.close()} href="/#projects">browse my work</Link>.</div>}
            <button className="reset" onClick={clear}><RotateCw size={14} />{loading ? "Cancel" : "Start over"}</button>
          </>}
      </div>
      <form onSubmit={e => { e.preventDefault(); submit(query) }}>
        <input ref={input} autoComplete="off" aria-label="Question about Anand" placeholder="Ask about Anand…" maxLength={300} value={query} onChange={e => setQuery(e.target.value)} />
        <button className="circle" disabled={!query.trim() || loading} aria-label="Send question"><ArrowUp size={18} /></button>
      </form>
    </dialog>
  </LazyMotion>
}
