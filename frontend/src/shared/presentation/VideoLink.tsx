import type { ReactNode } from "react";
import { videoPlatform } from "../domain/video";

// Trazos de Simple Icons (CC0), con el blanco y los colores de cada logo.
const ICONS = new Map<string, ReactNode>([
  ["YouTube", <>
    <path fill="#fff" d="M9 8h7v8H9z" />
    <path fill="#dd2c28" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </>],
  ["Twitch", <>
    <path fill="#fff" d="M6 1h15v11l-6 6H6z" />
    <path fill="#9146ff" d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z" />
  </>],
  ["Google Drive", <>
    <path fill="#ffba00" d="M12.01 1.485c-2.082 0-3.754.02-3.743.047.01.02 1.708 3.001 3.774 6.62l3.76 6.574h3.76c2.081 0 3.753-.02 3.742-.047-.005-.02-1.708-3.001-3.775-6.62l-3.76-6.574z" />
    <path fill="#00ac47" d="M7.25 3.215a789.828 789.861 0 0 0-3.63 6.319L0 15.868l1.89 3.298 1.885 3.297 3.62-6.335 3.618-6.33-1.88-3.287C8.1 4.704 7.255 3.22 7.25 3.214z" />
    <path fill="#2684fc" d="M9.509 15.868l-.203.348c-.114.198-.96 1.672-1.88 3.287a423.93 423.948 0 0 1-1.698 2.97c-.01.026 3.24.042 7.222.042h7.244l1.796-3.157c.992-1.734 1.85-3.23 1.906-3.323l.104-.167h-7.249z" />
  </>],
]);

const OTHER = <>
  <circle cx="12" cy="12" r="11" fill="var(--accent)" />
  <path fill="var(--on-accent)" d="M9 7v10l8-5z" />
</>;

/** El logo de la plataforma, que lleva al video. Va al lado del nombre del nivel. */
export function VideoLink({ url, name }: { url: string; name: string }) {
  const platform = videoPlatform(url);
  const where = platform && ` en ${platform}`;
  return (
    <a className="video" href={url} target="_blank" rel="noreferrer" title={`Ver video${where}`} aria-label={`Ver video de ${name}${where}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">{ICONS.get(platform) ?? OTHER}</svg>
    </a>
  );
}
