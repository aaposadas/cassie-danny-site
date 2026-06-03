import { notFound } from "next/navigation";
import { client } from "@/lib/sanity";
import PostBody from "@/components/PostBody";
import PostHero from "@/components/PostHero";
import {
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
    <div className="bg-cream text-onyx">
      <article>
        <PostHero
          title={post.title}
          imageUrl={post.mainImage?.asset?.url}
          imageAlt={post.mainImage?.alt || "Devotional image"}
          fallbackImage="/leaves.jpg"
          date={post.publishedAt}
          excerpt={post.excerpt}
          backLink={{href: "/devotional", label: "Back to devotionals"}}
          tone="devotional"
          wave="swell"
        />

        <section className="mx-auto max-w-4xl px-6 py-12 md:px-10 md:py-16">
          {post.body ? (
            <PostBody value={post.body} />
          ) : (
            <p className="font-sans text-lg text-onyx/75">
              No devotional content has been added yet.
            </p>
          )}
        </section>
      </article>
    </div>
  );
}
