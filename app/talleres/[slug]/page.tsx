import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { VideoCard } from "@/components/video-card";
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
    <PageHero eyebrow="Talleres" title={topic.title} text={topic.summary} />

    <section className="py-20 sm:py-28"><div className="container-page grid gap-14 lg:grid-cols-[.9fr_1.1fr]">
      <div className="grid content-start gap-12">
        <div><p className="eyebrow">Qué se ve</p><ul className="mt-6 grid gap-3">{topic.covers.map((item) => <li key={item} className="rounded-xl border border-slate-200 p-5 leading-7">{item}</li>)}</ul></div>
        <div><p className="eyebrow">Para quién</p><p className="mt-4 text-lg leading-8 text-slate-600">{topic.audience}</p></div>
        <div><p className="eyebrow">Qué se llevan</p><ul className="mt-6 grid gap-3">{topic.takeaways.map((item) => <li key={item} className="flex gap-3 leading-7"><span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-blue-600" />{item}</li>)}</ul></div>
        <div><p className="eyebrow">Formatos</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-2xl bg-[#f4f6f8] p-6"><h3 className="font-black">Charla</h3><p className="mt-2 text-sm leading-6 text-slate-600">{topic.talkDuration}</p></div><div className="rounded-2xl bg-[#f4f6f8] p-6"><h3 className="font-black">Taller</h3><p className="mt-2 text-sm leading-6 text-slate-600">{topic.workshopDuration}</p></div></div></div>
      </div>
      <div><WorkshopRequestForm topicSlug={topic.slug} topicOptions={workshopTopics.map((item) => ({ value: item.slug, label: item.title }))} /></div>
    </div></section>

    {topic.videos.length > 0 && <section className="bg-[#f4f6f8] py-20 sm:py-28"><div className="container-page"><p className="eyebrow">Videos</p><h2 className="section-title mt-4">Para conocer el tema antes de pedirlo.</h2><div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{topic.videos.map((video) => <VideoCard key={video.id} video={{ id: video.id, title: video.title, description: "", category: topic.title, youtubeUrl: `https://www.youtube.com/watch?v=${video.id}`, thumbnailUrl: `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` }} />)}</div></div></section>}
  </>;
}
