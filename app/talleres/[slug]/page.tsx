import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VideoCard } from "@/components/video-card";
import { WorkshopHero } from "@/components/workshop-layout";
import { WorkshopRequestForm } from "@/components/workshop-request-form";
import { getWorkshopTopic, workshopTopicSlugs, workshopTopics } from "@/content/talleres";

export const dynamicParams = false;

export function generateStaticParams() {
  return workshopTopicSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const topic = getWorkshopTopic((await params).slug);
  if (!topic) return {};
  const description = `${topic.summary} Charla o taller práctico para ${topic.audience.charAt(0).toLowerCase()}${topic.audience.slice(1)}`;
  return {
    title: topic.title,
    description,
    openGraph: { type: "website", locale: "es_CL", siteName: "TechFoundersLab", title: `${topic.title} | TechFoundersLab`, description },
  };
}

export default async function WorkshopTopicPage({ params }: { params: Promise<{ slug: string }> }) {
  const topic = getWorkshopTopic((await params).slug);
  if (!topic) notFound();

  return <>
    <WorkshopHero
      eyebrow="Taller y charla"
      title={topic.title}
      text={topic.summary}
      back={{ href: "/talleres", label: "Todos los temas" }}
      facts={[
        { label: "Charla", value: topic.talkDuration },
        { label: "Taller", value: topic.workshopDuration },
        { label: "Modalidad", value: "Presencial u online" },
      ]}
    />

    <section className="py-16 sm:py-24"><div className="container-page grid gap-14 lg:grid-cols-[1fr_28rem] lg:gap-20">
      <div className="grid content-start gap-14">
        <div><h2 className="eyebrow">Qué se ve</h2><ul className="mt-5 border-b border-slate-200">{topic.covers.map((item) => <li key={item} className="border-t border-slate-200 py-4 text-lg leading-7">{item}</li>)}</ul></div>
        <div><h2 className="eyebrow">Para quién</h2><p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">{topic.audience}</p></div>
        <div><h2 className="eyebrow">Qué se llevan</h2><ul className="mt-5 border-b border-slate-200">{topic.takeaways.map((item) => <li key={item} className="border-t border-slate-200 py-4 text-lg leading-7">{item}</li>)}</ul></div>
      </div>
      <div><WorkshopRequestForm topicSlug={topic.slug} topicOptions={workshopTopics.map((item) => ({ value: item.slug, label: item.title }))} /></div>
    </div></section>

    {topic.videos.length > 0 && <section className="bg-[#f4f6f8] py-16 sm:py-24"><div className="container-page"><h2 className="eyebrow">Videos</h2><p className="mt-4 max-w-3xl text-balance text-3xl font-black leading-tight tracking-[-.035em] sm:text-4xl">Para conocer el tema antes de pedirlo.</p><div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{topic.videos.map((video) => <VideoCard key={video.id} video={{ id: video.id, title: video.title, description: "", category: topic.title, youtubeUrl: `https://www.youtube.com/watch?v=${video.id}`, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` }} />)}</div></div></section>}
  </>;
}
