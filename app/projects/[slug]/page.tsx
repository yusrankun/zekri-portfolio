
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Images,
  Layers3,
  Target,
} from "lucide-react";
import { projects } from "../data";
import ProjectGallery from "./project-gallery";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: `${project.title} | Portfolio`,
    description: project.description,
  };
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  const coverImage = project.images?.[0];
  const galleryImages = project.images ?? [];
  const sections = project.sections ?? [];

  return (
    <main className="min-h-screen bg-[#080b12] text-slate-200">
      <div className="container mx-auto max-w-6xl px-5 py-10 md:px-8 md:py-14">

        {/* Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-sky-300"
          >
            <ArrowLeft size={16} />
            Back to projects
          </Link>

          <span className="text-xs tracking-[.18em] text-slate-600">
            PROJECT {project.n}
          </span>
        </div>

        {/* Project Heading */}
        <header className="mt-12 max-w-4xl">
          <p className="text-xs font-bold tracking-[.2em] text-sky-300">
            {project.category}
          </p>

          <h1 className="mt-4 text-4xl font-semibold leading-tight text-white md:text-6xl">
            {project.title}
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-slate-400 md:text-lg">
            {project.description}
          </p>
        </header>

        {/* Cover Image */}
        {coverImage && (
          <section className="mt-12">
            <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-slate-900">
              <Image
                src={`/projects/${project.slug}/${coverImage}`}
                alt={`${project.title} project cover`}
                fill
                priority
                className="object-contain"
                sizes="(max-width: 768px) 100vw, 1152px"
              />
            </div>

            <p className="mt-3 text-xs text-slate-600">
              Project preview · Explore the gallery below
            </p>
          </section>
        )}

        {/* Overview and Project Details */}
        <section className="mt-16 grid gap-10 lg:grid-cols-[1fr_320px]">

          <div>
            {/* Project Overview */}
            <div className="flex items-center gap-3">
              <Target className="text-sky-300" size={21} />
              <h2 className="text-2xl font-semibold text-white">
                Project Overview
              </h2>
            </div>

            <p className="mt-5 text-sm leading-8 text-slate-400 md:text-base">
              {project.description}
            </p>

            {/* Dynamic Documentation Sections */}
            {sections.map((section, index) => (
              <section
                key={`${section.heading}-${index}`}
                className="mt-12"
              >
                <div className="flex items-center gap-3">
                  <Layers3
                    className="shrink-0 text-sky-300"
                    size={21}
                  />

                  <h2 className="text-xl font-semibold text-white md:text-2xl">
                    {section.heading}
                  </h2>
                </div>

                {section.content && (
                  <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
                    {section.content}
                  </p>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 space-y-3">
                    {section.bullets.map((item, bulletIndex) => (
                      <li
                        key={bulletIndex}
                        className="flex gap-3 text-sm leading-7 text-slate-400 md:text-base"
                      >
                        <span className="mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            {/* Tools and Technologies */}
            <section className="mt-12">
              <div className="flex items-center gap-3">
                <Code2 className="text-sky-300" size={21} />

                <h2 className="text-2xl font-semibold text-white">
                  Tools & Technologies
                </h2>
              </div>

              <p className="mt-4 text-sm leading-8 text-slate-400 md:text-base">
                Technologies and tools used throughout the project development
                and implementation.
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-full border border-white/10 bg-white/[.03] px-3 py-2 text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </section>

            {/* Results and Outcome */}
            <section className="mt-12 rounded-2xl border border-sky-300/15 bg-sky-300/[.04] p-6 md:p-8">
              <div className="flex items-center gap-3">
                <CheckCircle2 className="text-sky-300" size={21} />

                <h2 className="text-xl font-semibold text-white">
                  Results & Outcome
                </h2>
              </div>

              <p className="mt-4 text-sm leading-8 text-slate-300 md:text-base">
                {project.result}
              </p>
            </section>
          </div>

          {/* Project Details Sidebar */}
          <aside className="h-fit rounded-2xl border border-white/10 bg-white/[.025] p-6">
            <div className="flex items-center gap-3">
              <Code2 className="text-sky-300" size={20} />

              <h2 className="font-semibold text-white">
                Project Details
              </h2>
            </div>

            <div className="mt-6 space-y-5">

              <div>
                <p className="text-xs text-slate-600">
                  Category
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {project.category}
                </p>
              </div>

              <div className="border-t border-white/10 pt-5">
                <p className="text-xs text-slate-600">
                  Technologies
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {project.stack.length} tools / technologies
                </p>
              </div>

              {/* Combined Documentation */}
              <div className="border-t border-white/10 pt-5">
                <p className="text-xs text-slate-600">
                  Documentation
                </p>

                <p className="mt-1 text-sm leading-6 text-slate-300">
                  {sections.length} sections · {galleryImages.length} images
                </p>
              </div>

            </div>
          </aside>
        </section>

        {/* Project Gallery */}
        <section className="mt-20 border-t border-white/10 pt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold tracking-[.2em] text-sky-300">
                VISUAL DOCUMENTATION
              </p>

              <h2 className="mt-3 text-3xl font-semibold text-white">
                Project Gallery
              </h2>

              <p className="mt-3 text-sm text-slate-500">
                Explore the visual documentation of this project.
              </p>
            </div>

            <span className="inline-flex items-center gap-2 text-xs text-slate-500">
              <Images size={15} />
              {galleryImages.length} images
            </span>
          </div>

          {galleryImages.length > 0 ? (
            <ProjectGallery
              images={galleryImages.map((image) => ({
                src: `/projects/${project.slug}/${image}`,
                alt: `${project.title} documentation`,
              }))}
            />
          ) : (
            <p className="mt-8 rounded-xl border border-dashed border-white/10 p-8 text-sm text-slate-500">
              Project documentation images have not been added yet.
            </p>
          )}
        </section>

        {/* Bottom Navigation */}
        <footer className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-sky-300"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-2 text-sm text-sky-300 transition hover:text-white"
          >
            Get in touch
            <ArrowUpRight size={16} />
          </Link>
        </footer>

      </div>
    </main>
  );
}
