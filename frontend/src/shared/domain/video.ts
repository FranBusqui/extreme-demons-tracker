/** Solo http(s), sin espacios: el perfil público lo muestra como enlace. */
export const isVideoUrl = (text: string) => text.length <= 500 && /^https?:\/\/\S+$/.test(text);

const PLATFORMS = { "youtube.com": "YouTube", "youtu.be": "YouTube", "twitch.tv": "Twitch", "drive.google.com": "Google Drive" };

/** El nombre de la plataforma según el dominio del link. De una que no está en PLATFORMS, el dominio. */
export function videoPlatform(url: string) {
  // new URL y no buscar en el texto: https://youtube.com@otro.com lleva a otro.com.
  const host = URL.canParse(url) ? new URL(url).hostname.replace(/^www\./, "") : "";
  return Object.entries(PLATFORMS).find(([domain]) => host === domain || host.endsWith(`.${domain}`))?.[1] ?? host;
}
