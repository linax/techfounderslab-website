import type { MetadataRoute } from "next";
import { workshopTopicSlugs } from "@/content/talleres";
export default function sitemap(): MetadataRoute.Sitemap { const base=process.env.NEXT_PUBLIC_SITE_URL||"https://techfounderslab.example"; return ["","/videos","/newsletter","/libros","/sobre-mi","/talleres",...workshopTopicSlugs.map(slug=>`/talleres/${slug}`),"/colaboraciones","/privacidad"].map(path=>({url:`${base}${path}`,lastModified:new Date(),changeFrequency:path===""?"weekly":"monthly",priority:path===""?1:.7})); }
