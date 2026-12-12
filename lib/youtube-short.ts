/** YouTube serves Shorts at `/shorts/{id}` (200) and sends long/live videos to `/watch`. `null` means we could not tell. */
export function isYouTubeShortProbe(status: number, location: string | null): boolean | null {
  const loc = location ?? "";
  if (status >= 300 && status < 400 && /\/watch(\?|$)/.test(loc)) return false;
  if (status >= 300 && status < 400 && /\/shorts\//.test(loc)) return true;
  if (status === 200) return true;
  return null;
}
