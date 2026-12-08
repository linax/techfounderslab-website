export type NewsletterPost = {
  id: string;
  title: string;
  subtitle: string;
  publishedAt: string;
  url: string;
  thumbnailUrl?: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function text(value: unknown) {
  return typeof value === "string" ? value.normalize("NFC").trim() : "";
}

export async function getLatestNewsletterPosts(limit = 3): Promise<NewsletterPost[]> {
  const apiKey = process.env.BEEHIIV_API_KEY;
  const publicationId = process.env.BEEHIIV_PUB_ID;
  if (!apiKey || !publicationId) return [];

  const params = new URLSearchParams({
    limit: String(limit),
    status: "confirmed",
    order_by: "publish_date",
    direction: "desc",
    hidden_from_feed: "false",
  });

  try {
    const response = await fetch(`https://api.beehiiv.com/v2/publications/${encodeURIComponent(publicationId)}/posts?${params}`, {
      headers: { Authorization: `Bearer ${apiKey}` },
      next: { revalidate: 3600 },
    });
    if (!response.ok) throw new Error(`Beehiiv posts responded ${response.status}`);

    const result: unknown = await response.json();
    const data = isRecord(result) && Array.isArray(result.data) ? result.data : [];

    return data.flatMap((item): NewsletterPost[] => {
      if (!isRecord(item)) return [];
      const id = text(item.id);
      const title = text(item.title);
      const url = text(item.web_url);
      if (!id || !title || !url || typeof item.publish_date !== "number") return [];
      const thumbnailUrl = text(item.thumbnail_url);
      return [{
        id,
        title,
        subtitle: text(item.subtitle),
        publishedAt: new Date(item.publish_date * 1000).toISOString(),
        url,
        thumbnailUrl: thumbnailUrl || undefined,
      }];
    });
  } catch (error) {
    console.error("No fue posible cargar las ediciones de la newsletter", error);
    return [];
  }
}
