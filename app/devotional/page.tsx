import { client } from "@/lib/sanity";
import PostCard from "@/components/PostCard";
import PageHero from "@/components/PageHero";
import PostHero from "@/components/PostHero";
import {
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
    <div className="bg-cream text-onyx">
      {latestPost ? (
        <PostHero
          title={latestPost.title}
          imageUrl={latestPost.mainImage?.asset?.url}
          imageAlt={latestPost.mainImage?.alt || "Featured devotional image"}
          fallbackImage="/leaves.jpg"
          label="Latest Devotional"
          date={latestPost.publishedAt}
          cta={{
            href: `/devotional/${latestPost.slug.current}`,
            label: "Read devotional",
          }}
          tone="devotional"
          wave="swell"
        />
      ) : (
        <PageHero
          title="Devotional"
          image="/leaves.jpg"
          accent="plum"
          wave="swell"
        />
      )}

      <section className="section-pad flex flex-col gap-8 py-16">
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
          <div className="site-card p-8 font-sans">
            {latestPost
              ? "This is the only devotional published so far."
              : "No devotionals have been published yet."}
          </div>
        )}
      </section>
    </div>
  );
}
