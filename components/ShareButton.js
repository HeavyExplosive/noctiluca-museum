'use client';
import { useState } from 'react';

export default function ShareButton() {
  const [msg, setMsg] = useState('Share');
  const copy = async () => {
    try { await navigator.clipboard.writeText(location.href); setMsg('Link copied'); }
    catch { setMsg('Copy from the address bar'); }
    setTimeout(() => setMsg('Share'), 2000);
  };
  return <button type="button" className="btn ghost" onClick={copy}>{msg}</button>;
}
