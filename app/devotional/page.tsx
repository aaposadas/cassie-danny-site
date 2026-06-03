import Image from "next/image";
import Link from "next/link";
import { client } from "@/lib/sanity";
import PostCard from "@/components/PostCard";
import {
  formatDate,
  POSTS_BY_CATEGORY_QUERY,
  sanityFetchOptions,
  type PostListItem,
} from "@/lib/posts";

export default async function Devotional() {
  const posts = await client.fetch<PostListItem[]>(
    POSTS_BY_CATEGORY_QUERY,
    { category: "devotional" },
    sanityFetchOptions,
  );
  const [latestPost, ...olderPosts] = posts;

  return (
    <main className="bg-cream text-onyx">
      {latestPost ? (
        <section className="relative min-h-[620px] overflow-hidden px-6 pt-40 pb-16 text-white md:px-16 lg:px-32">
          {latestPost.mainImage?.asset?.url ? (
            <Image
              src={latestPost.mainImage.asset.url}
              fill
              priority
              className="object-cover"
              alt={latestPost.mainImage?.alt || "Featured devotional image"}
            />
          ) : (
            <div className="absolute inset-0 bg-[url('/leaves.jpg')] bg-cover bg-center" />
          )}
          <div className="absolute inset-0 bg-linear-to-r from-onyx/85 via-plum/65 to-olive/45" />

          <div className="relative z-10 flex min-h-[460px] max-w-4xl flex-col justify-end gap-5">
            <span className="w-fit rounded-full border border-white/35 bg-white/10 px-4 py-2 font-sans text-sm font-semibold uppercase tracking-wider">
              Latest Devotional
            </span>
            <div className="flex flex-col gap-3">
              <h1>{latestPost.title}</h1>
              {formatDate(latestPost.publishedAt) && (
                <time className="font-sans text-sm font-semibold text-white/80">
                  {formatDate(latestPost.publishedAt)}
                </time>
              )}
            </div>
            <p className="max-w-2xl font-sans text-lg leading-8 text-white/90">
              {latestPost.excerpt || "A recent reflection from Danny and Cassie."}
            </p>
            <Link
              href={`/devotional/${latestPost.slug.current}`}
              className="w-fit rounded-lg bg-cream px-5 py-3 font-sans font-semibold text-onyx transition-colors hover:bg-white"
            >
              Read devotional
            </Link>
          </div>
        </section>
      ) : (
        <section className="relative flex min-h-[420px] items-center justify-center bg-[url('/leaves.jpg')] bg-cover bg-center px-6 pt-32 text-white md:px-16 lg:px-32">
          <div className="absolute inset-0 bg-plum/75" />
          <div className="relative z-10 flex max-w-3xl flex-col items-center gap-4 text-center">
            <h1>Devotional</h1>
            <p className="font-sans text-lg">
              Recent reflections, updates, and encouragement will appear here.
            </p>
          </div>
        </section>
      )}

      <section className="flex flex-col gap-8 px-6 py-16 md:px-16 lg:px-32">
        <div className="flex flex-col gap-2">
          <h2>{olderPosts.length > 0 ? "More Devotionals" : "Devotionals"}</h2>
          <p className="max-w-3xl font-sans text-onyx/75">
            Reflections, ministry updates, and encouragement from life with Chi
            Alpha in Arkansas.
          </p>
        </div>

        {olderPosts.length > 0 ? (
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
            {olderPosts.map((post) => (
              <PostCard
                key={post._id}
                post={post}
                href={`/devotional/${post.slug.current}`}
                imageAltFallback="Devotional image"
                showDate
              />
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-plum/15 bg-white p-8 font-sans shadow-xl/20">
            {latestPost
              ? "This is the only devotional published so far."
              : "No devotionals have been published yet."}
          </div>
        )}
      </section>
    </main>
  );
}
