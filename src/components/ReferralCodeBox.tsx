"use client";

import { useState } from "react";
import { Copy, Check, ExternalLink } from "lucide-react";

export function CopyReferralCode({ code, brand }: { code: string; brand?: string }) {
  const [feedback, setFeedback] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setFeedback("Code copié");
    } catch { setFeedback("Sélectionnez le code et copiez-le manuellement."); }
  }
  return <>
    <div className="code-line"><code>{code}</code><button type="button" className="button" onClick={copy} aria-label={brand ? `Copier le code de ${brand}` : undefined}>{feedback === "Code copié" ? <Check size={16}/> : <Copy size={16}/>} Copier le code</button></div>
    <span role="status">{feedback}</span>
  </>;
}

export function ReferralCodeBox({ code, url, brand, disclosure, invitationLabel }: { code?: string; url?: string; brand: string; disclosure?: string; invitationLabel?: string }) {
  return <div className="referral-box">
    {code && <CopyReferralCode code={code}/>}
    {url && <a href={url} className="button" rel="sponsored nofollow noopener noreferrer" aria-label={invitationLabel ?? `Profiter de l’offre ${brand}`}>{invitationLabel ?? "Profiter de l’offre"} <ExternalLink size={15} aria-hidden/></a>}
    <p className="fine-print">{disclosure || "L’éditeur peut recevoir un avantage si vous utilisez cette invitation."}</p>
  </div>;
}
