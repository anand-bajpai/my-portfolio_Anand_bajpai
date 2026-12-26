"use client";
import { Sparkles } from "lucide-react";

export default function AskButton() {
  return <button
    aria-label="Ask Anand AI"
    aria-haspopup="dialog"
    aria-controls="ask"
    onClick={event => {
      // WebKit can open dialogs from pointer clicks without focusing the trigger.
      event.currentTarget.focus({ preventScroll: true });
      document.querySelector<HTMLDialogElement>("#ask")?.showModal();
    }}
  ><Sparkles size={18} />Ask Anand AI</button>;
}
