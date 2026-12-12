import { site, type Video, videos as configuredVideos } from "@/content/site";
import { isYouTubeShortProbe } from "./youtube-short";

const FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${site.youtubeChannelId}`;
const REVALIDATE = { next: { revalidate: 3600 } } as const;

function decodeXml(value: string) {
  return value.replaceAll("&amp;", "&").replaceAll("&lt;", "<").replaceAll("&gt;", ">").replaceAll("&quot;", '"').replaceAll("&#39;", "'");
}

function tag(entry: string, name: string) {
  const match = entry.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${name}>`));
  return match ? decodeXml(match[1].replace(/^<!\[CDATA\[|\]\]>$/g, "").trim()) : "";
}

async function isYouTubeShort(id: string, title: string): Promise<boolean> {
  if (/\b#shorts?\b/i.test(title)) return true;
  try {
    const response = await fetch(`https://www.youtube.com/shorts/${id}`, { method: "HEAD", redirect: "manual", ...REVALIDATE });
    return isYouTubeShortProbe(response.status, response.headers.get("location")) === true;
  } catch {
    return false;
  }
}

export async function getYouTubeVideos(): Promise<Video[]> {
  try {
    const response = await fetch(FEED_URL, REVALIDATE);
    if (!response.ok) throw new Error(`YouTube feed responded ${response.status}`);
    const entries = (await response.text()).match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    const feedVideos = entries.map((entry): Video => {
      const id = tag(entry, "yt:videoId");
      return { id, title: tag(entry, "title"), description: tag(entry, "media:description"), category: "Últimos videos", publishedAt: tag(entry, "published"), youtubeUrl: `https://www.youtube.com/watch?v=${id}`, thumbnailUrl: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
    }).filter(video => video.id && video.title);
    const keep = await Promise.all(feedVideos.map(async video => ({ video, drop: await isYouTubeShort(video.id, video.title) })));
    const videos = keep.filter(item => !item.drop).map((item, index) => ({ ...item.video, featured: index === 0 }));
    return videos.length ? videos : configuredVideos;
  } catch (error) {
    console.error("No fue posible actualizar el feed de YouTube", error);
    return configuredVideos;
  }
}
