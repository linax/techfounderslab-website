import Image from "next/image";
import type { Video } from "@/content/site";
import { Play } from "./icons";

const dateFormatter = new Intl.DateTimeFormat("es-CL", { day: "numeric", month: "long", year: "numeric" });

export function VideoCard({ video, priority = false }: { video: Video; priority?: boolean }) {
  if (!video.youtubeUrl || !video.thumbnailUrl) return null;
  return <article className="border-t border-ink/15 bg-white pt-5"><a href={video.youtubeUrl} target="_blank" rel="noreferrer" className="group block" aria-label={`Ver en YouTube: ${video.title}`}><div className="relative aspect-video overflow-hidden bg-paper"><Image src={video.thumbnailUrl} alt="" fill priority={priority} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover" /><span className="absolute inset-0 grid place-items-center bg-black/10 transition group-hover:bg-black/20"><span className="grid h-14 w-14 place-items-center rounded-full bg-signal text-ink"><Play className="h-7 w-7" /></span></span></div><div className="py-6 pr-2">{video.publishedAt && <time className="eyebrow text-signal-text" dateTime={video.publishedAt}>{dateFormatter.format(new Date(video.publishedAt))}</time>}<h3 className="mt-2 text-xl font-light leading-7 tracking-tight">{video.title}</h3></div></a></article>;
}
