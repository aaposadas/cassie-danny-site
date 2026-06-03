import Image from "next/image";
import CollegeStudents from "@/public/college_students.jpg";
import { Goal, BookOpen, HeartHandshake } from "lucide-react";
import { client } from "@/lib/sanity";
import SubscribeForm from "@/components/SubscribeForm";
import PostCard from "@/components/PostCard";
import {
  POSTS_BY_CATEGORY_QUERY,
  sanityFetchOptions,
  type PostListItem,
} from "@/lib/posts";

export default async function Home() {
  const posts = await client.fetch<PostListItem[]>(
    POSTS_BY_CATEGORY_QUERY,
    { category: "update" },
    sanityFetchOptions,
  );

  return (
    <div>
      {/* HERO */}
      <section className="relative min-h-screen flex items-center text-white">
        {/* Background Image */}
        <Image
          src="/posadas_fam.jpeg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />

        {/* Content */}
        <div className="relative z-10 text-left max-w-3xl px-32">
          <h1 className="text-shadow-lg/30">
            Reaching College Students in Arkansas
          </h1>
        </div>

        {/* ✅ SVG NOW INSIDE HERO */}
        <svg
          className="absolute bottom-0 left-0 w-full block"
          viewBox="0 0 1440 180"
        >
          <path
            fill="#858B5F"
            d="M0,128L60,133.3C120,139,240,149,360,160C480,171,600,181,720,170.7C840,160,960,128,1080,112C1200,96,1320,96,1380,96L1440,96L1440,320L0,320Z"
          />
        </svg>
      </section>

      {/* intro */}
      <section className="bg-olive text-cream justify-between flex gap-10">
        <div className="w-2/3 px-32 py-20 flex flex-col gap-6">
          <h2>&ldquo;Something inspirational about what you are doing&rdquo;</h2>
          <span className="font-sans">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vel
            blandit felis. Etiam dictum dolor ut blandit suscipit. Vivamus nec
            auctor massa, et egestas velit. Donec tempor volutpat urna, eu
            iaculis odio molestie in.
          </span>
        </div>
        <div className="relative w-1/3 overflow-hidden rounded-tl-[350px]">
          <Image
            src={CollegeStudents}
            alt="students"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Cards */}
      <section className="bg-cream pt-12 text-onyx px-32 flex gap-10">
        <div className="shadow-xl/20 flex-1 gap-2 p-6 rounded-3xl items-center justify-center flex flex-col border-mist-900">
          <BookOpen size={48} className="mb-4" />
          <h3>Our Story</h3>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vel
            blandit felis. Etiam dictum dolor ut blandit suscipit. Vivamus nec
            auctor massa, et egestas velit.
          </span>
        </div>
        <div className="shadow-xl/20 flex-1 p-6 gap-2 rounded-3xl items-center justify-center flex flex-col border-mist-900">
          <Goal size={48} className="mb-4" />
          <h3>Our Mission</h3>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum
            tristique luctus. Nam dolor lorem, aliquet vel enim nec, bibendum
            elementum sapien.
          </span>
        </div>
        <div className="shadow-xl/20 gap-2 flex-1 p-6 rounded-3xl items-center justify-center flex flex-col border-mist-900">
          <HeartHandshake size={48} className="mb-4" />
          <h3>How You Can Help </h3>
          <span>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum
            tristique luctus. Nam dolor lorem, aliquet vel enim nec, bibendum
            elementum sapien. V
          </span>
        </div>
      </section>
      {/* Latest Updates */}
      <section className="px-32 pt-12 bg-cream text-onyx flex flex-col gap-4">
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

      <SubscribeForm />
    </div>
  );
}
