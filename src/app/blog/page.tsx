import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Journal & Jewellery Buying Guides",
  description:
    "Read expert guides on BIS HUID gold hallmarking, painless ear piercing in Chandkheda, custom bridal jewellery, and diamond care.",
};

export default async function BlogPage() {
  const posts = await prisma.blogPost.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <Header />
      <main className="flex-1 bg-[#F4F4F5]">
        <section className="bg-[#0E0E0F] py-14 text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C9A96E]">
              Kamlesh Journal
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium sm:text-5xl">
              Jewellery Guides & Editorial Stories
            </h1>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div className="grid gap-8 md:grid-cols-2">
            {posts.map((post) => (
              <article
                key={post.id}
                className="flex flex-col border border-[#D9D9DB] bg-white transition hover:border-[#C9A96E]"
              >
                <Link
                  href={`/blog/${post.slug}`}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-[#EFEFF1]"
                >
                  <Image
                    src={post.coverImage}
                    alt={post.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C9A96E]">
                      {post.category}
                    </span>
                    <Link href={`/blog/${post.slug}`}>
                      <h2 className="mt-2 font-serif text-2xl font-medium text-[#0E0E0F] hover:text-[#B59150]">
                        {post.title}
                      </h2>
                    </Link>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A4F]">
                      {post.excerpt}
                    </p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#0E0E0F] hover:text-[#C9A96E]"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
