import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { client } from "@/lib/sanity";
import PostBody from "@/components/PostBody";
import {
  formatDate,
  POST_BY_CATEGORY_AND_SLUG_QUERY,
  sanityFetchOptions,
  SLUGS_BY_CATEGORY_QUERY,
  type PostDetail,
} from "@/lib/posts";

export async function generateStaticParams() {
  const slugs = await client.fetch<{ slug: string }[]>(
    SLUGS_BY_CATEGORY_QUERY,
    { category: "devotional" },
    sanityFetchOptions,
  );

  return slugs.map((post) => ({
    slug: post.slug,
  }));
}

export default async function DevotionalPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await client.fetch<PostDetail | null>(
    POST_BY_CATEGORY_AND_SLUG_QUERY,
    { slug, category: "devotional" },
    sanityFetchOptions,
  );

  if (!post) {
    notFound();
  }

  return (
    <main className="bg-cream text-onyx">
      <article>
        <section className="relative flex min-h-[560px] items-end overflow-hidden px-6 pt-40 pb-16 text-white md:px-16 lg:px-32">
          {post.mainImage?.asset?.url ? (
            <Image
              src={post.mainImage.asset.url}
              fill
              priority
              className="object-cover"
              alt={post.mainImage?.alt || "Devotional image"}
            />
          ) : (
            <div className="absolute inset-0 bg-[url('/leaves.jpg')] bg-cover bg-center" />
          )}
          <div className="absolute inset-0 bg-linear-to-r from-onyx/85 via-plum/65 to-olive/45" />

          <div className="relative z-10 flex max-w-4xl flex-col gap-5">
            <Link
              href="/devotional"
              className="w-fit font-sans text-sm font-semibold uppercase tracking-wider text-white/80 transition-colors hover:text-white"
            >
              Back to devotionals
            </Link>
            <h1>{post.title}</h1>
            {formatDate(post.publishedAt) && (
              <time className="font-sans text-sm font-semibold text-white/80">
                {formatDate(post.publishedAt)}
              </time>
            )}
            {post.excerpt && (
              <p className="max-w-2xl font-sans text-lg leading-8 text-white/90">
                {post.excerpt}
              </p>
            )}
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-6 py-16 md:px-10">
          {post.body ? (
            <PostBody value={post.body} />
          ) : (
            <p className="font-sans text-lg text-onyx/75">
              No devotional content has been added yet.
            </p>
          )}
        </section>
      </article>
    </main>
  );
}
