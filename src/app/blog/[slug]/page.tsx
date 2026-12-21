import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.seoTitle,
    description: post.seoDescription,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await prisma.blogPost.findUnique({ where: { slug } });
  if (!post) notFound();

  return (
    <>
      <Header />
      <main className="flex-1 bg-white">
        <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#6B6B70] hover:text-[#12100E]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Journal</span>
          </Link>

          <div className="mt-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C59B38]">
              {post.category}
            </span>
            <h1 className="mt-2 font-serif text-3xl font-medium leading-tight text-[#12100E] sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-3 text-sm text-[#6B6B70]">{post.excerpt}</p>
          </div>

          <div className="relative my-8 aspect-[16/9] w-full overflow-hidden border border-[#E8E0CD]">
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className="object-cover"
            />
          </div>

          <div className="space-y-4 text-base leading-relaxed text-[#2B2620]">
            {post.content.split("\n").map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>

          <div className="mt-12 border border-[#DFD6C0] bg-[#F7F3EA] p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <p className="font-serif text-xl font-medium text-[#12100E]">
                Have questions for our Delhi Darwaja specialists?
              </p>
              <p className="text-xs text-[#6B6B70]">
                Visit Old City, Delhi Chakla, Delhi Darwaja or chat directly on WhatsApp.
              </p>
            </div>
            <Link
              href="/contact"
              className="bg-[#12100E] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#C59B38] hover:bg-[#C59B38] hover:text-[#12100E]"
            >
              Contact Showroom
            </Link>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
