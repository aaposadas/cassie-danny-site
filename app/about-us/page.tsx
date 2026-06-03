import Carousel from "@/components/Carousel";
import PageHero from "@/components/PageHero";
import { client } from "@/lib/sanity";
import PostCard from "@/components/PostCard";
import {
  POSTS_BY_CATEGORY_QUERY,
  sanityFetchOptions,
  type PostListItem,
} from "@/lib/posts";

export default async function AboutUs() {
  const posts = await client.fetch<PostListItem[]>(
    POSTS_BY_CATEGORY_QUERY,
    { category: "update" },
    sanityFetchOptions,
  );

  return (
    <div className="bg-cream">
      <PageHero
        title="Called to Serve"
        image="/leaves.jpg"
        accent="plum"
        wave="arc"
      />

      {/* Carousel */}
      <Carousel
        slides={["/team.jpg", "/college_students.jpg", "/painting.jpg"]}
      />

      {/*About Us Text*/}
      <div className="section-pad font-sans">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc eu augue
        convallis, commodo tellus quis, egestas leo. Lorem ipsum dolor sit amet,
        consectetur adipiscing elit. Interdum et malesuada fames ac ante ipsum
        primis in faucibus. Lorem ipsum dolor sit amet, consectetur adipiscing
        elit. In cursus libero justo, sed cursus est sagittis sit amet. Donec
        metus nulla, posuere at risus vitae, auctor ultrices neque. Etiam mattis
        hendrerit hendrerit. Aliquam erat volutpat. Nam iaculis vestibulum mi eu
        lobortis. Vestibulum euismod ultricies odio vel pulvinar. Ut et ipsum
        lacus. Fusce vehicula sit amet arcu lacinia pretium.<br></br> <br></br>
        Mauris sed nulla efficitur, porttitor magna sed, facilisis velit. Duis
        condimentum metus in rhoncus mollis. Curabitur blandit, neque in congue
        feugiat, metus velit tempus augue, sit amet lacinia erat elit eu ex.
        Donec convallis justo erat, quis porttitor velit vehicula sed. Nam
        efficitur turpis sit amet turpis accumsan, egestas pellentesque odio
        sagittis. Quisque aliquet at risus sed aliquam. Sed turpis mi, blandit
        et pretium in, sagittis consequat nibh.
      </div>

      <section className="section-pad flex flex-col gap-4 bg-cream py-12 text-onyx">
        <h2>Latest Updates</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              href={`/updates/${post.slug.current}`}
              className="site-card flex flex-col transition-transform hover:-translate-y-1"
              contentClassName="p-6 flex flex-col gap-2"
              imageClassName="relative w-full h-48 bg-olive/15"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
