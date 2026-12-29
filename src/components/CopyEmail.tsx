"use client";

import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { contact } from "@/data/portfolio";

export default function CopyEmail() {
  const [status, setStatus] = useState("");
  useEffect(() => {
    if (!status) return;
    const timer = window.setTimeout(() => setStatus(""), 3000);
    return () => clearTimeout(timer);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(contact.email);
      setStatus("Copied");
    } catch {
      const address = document.querySelector("#email");
      const selection = window.getSelection();
      if (address && selection) {
        selection.removeAllRanges();
        selection.selectAllChildren(address);
      }
      setStatus("Select and copy the email address");
    }
  }

  return (
    <div className="copy">
      <button aria-label="Copy email address" title="Copy email address" onClick={copy}>
        {status === "Copied" ? <Check /> : <Copy />}
      </button>
      <span role="status">{status}</span>
    </div>
  );
}
