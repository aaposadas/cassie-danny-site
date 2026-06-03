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
    <div className="bg-cream">
      {/* HERO */}
      <section className="relative flex min-h-screen items-center text-white">
        {/* Background Image */}
        <Image
          src="/posadas_fam.jpeg"
          alt="Hero background"
          fill
          priority
          className="object-cover"
        />

        {/* Content */}
        <div className="section-pad relative z-10 max-w-3xl pt-32 text-left md:pt-0">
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
            fill="var(--color-olive)"
            d="M0,128L60,133.3C120,139,240,149,360,160C480,171,600,181,720,170.7C840,160,960,128,1080,112C1200,96,1320,96,1380,96L1440,96L1440,320L0,320Z"
          />
        </svg>
      </section>

      {/* intro */}
      <section className="grid bg-olive text-cream lg:grid-cols-[2fr_1fr]">
        <div className="section-pad section-y flex flex-col gap-6 lg:pr-12">
          <h2>&ldquo;Something inspirational about what you are doing&rdquo;</h2>
          <span className="max-w-3xl font-sans text-lg leading-8 text-cream/85">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vel
            blandit felis. Etiam dictum dolor ut blandit suscipit. Vivamus nec
            auctor massa, et egestas velit. Donec tempor volutpat urna, eu
            iaculis odio molestie in.
          </span>
        </div>
        <div className="relative min-h-[280px] overflow-hidden rounded-tl-[120px] md:min-h-[360px] lg:rounded-tl-[260px]">
          <Image
            src={CollegeStudents}
            alt="students"
            fill
            className="object-cover"
          />
        </div>
      </section>

      {/* Cards */}
      <section className="section-pad grid gap-8 bg-cream pt-12 text-onyx md:grid-cols-3">
        <div className="site-card flex flex-col gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-olive/15 text-olive">
            <BookOpen size={26} />
          </div>
          <h3 className="card-title">Our Story</h3>
          <span className="card-copy">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nunc vel
            blandit felis. Etiam dictum dolor ut blandit suscipit. Vivamus nec
            auctor massa, et egestas velit.
          </span>
        </div>
        <div className="site-card flex flex-col gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-plum/15 text-plum">
            <Goal size={26} />
          </div>
          <h3 className="card-title">Our Mission</h3>
          <span className="card-copy">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum
            tristique luctus. Nam dolor lorem, aliquet vel enim nec, bibendum
            elementum sapien.
          </span>
        </div>
        <div className="site-card flex flex-col gap-4 p-6">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-steelblue/15 text-steelblue">
            <HeartHandshake size={26} />
          </div>
          <h3 className="card-title">How You Can Help</h3>
          <span className="card-copy">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Duis rutrum
            tristique luctus. Nam dolor lorem, aliquet vel enim nec, bibendum
            elementum sapien. V
          </span>
        </div>
      </section>
      {/* Latest Updates */}
      <section className="section-pad flex flex-col gap-4 bg-cream pt-12 text-onyx">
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

      <SubscribeForm />
    </div>
  );
}
