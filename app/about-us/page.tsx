import Carousel from "@/components/Carousel";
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
    <div>
      {/* Hero Section */}
      <div className="relative flex justify-center items-center py-42 text-white bg-[url('/leaves.jpg')] bg-center bg-cover">
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/50"></div>

        {/* Content */}
        <h1 className="relative">Called to Serve</h1>

        {/* Curved bottom SVG */}
        <svg
          className="absolute -bottom-px w-full translate-y-px"
          viewBox="0 0 1440 100"
        >
          {" "}
          <path
            d="M0,0 C720,100 720,100 1440,0 L1440,100 L0,100 Z"
            fill="white"
          />
        </svg>
      </div>

      {/* Carousel */}
      <Carousel
        slides={["/team.jpg", "/college_students.jpg", "/painting.jpg"]}
      />

      {/*About Us Text*/}
      <div className="px-32 font-sans">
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

      <section className="px-32 py-12 bg-cream text-onyx flex flex-col gap-4">
        <h2>Latest Updates</h2>
        <div className="grid grid-cols-3 gap-10">
          {posts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              href={`/updates/${post.slug.current}`}
              className="shadow-xl/20 rounded-3xl overflow-hidden border border-mist-900 flex flex-col"
              contentClassName="p-6 flex flex-col gap-2"
              imageClassName="relative w-full h-48 bg-olive/15"
            />
          ))}
        </div>
      </section>
    </div>
  );
}
