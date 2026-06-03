import Image from "next/image";
import Link from "next/link";
import {formatDate, type PostListItem} from "@/lib/posts";

type PostCardProps = {
  post: PostListItem;
  href: string;
  imageAltFallback?: string;
  className?: string;
  contentClassName?: string;
  imageClassName?: string;
  showDate?: boolean;
};

export default function PostCard({
  post,
  href,
  imageAltFallback = "Post image",
  className = "flex min-h-full flex-col overflow-hidden rounded-3xl border border-plum/15 bg-white shadow-xl/20",
  contentClassName = "flex flex-1 flex-col gap-3 p-6",
  imageClassName = "relative h-56 w-full bg-olive/15",
  showDate = false,
}: PostCardProps) {
  return (
    <Link href={href} className={className}>
      <div className={imageClassName}>
        {post.mainImage?.asset?.url && (
          <Image
            src={post.mainImage.asset.url}
            fill
            className="object-cover"
            alt={post.mainImage?.alt || imageAltFallback}
          />
        )}
      </div>

      <div className={contentClassName}>
        {showDate && formatDate(post.publishedAt) && (
          <time className="font-sans text-sm font-semibold uppercase tracking-wider text-plum">
            {formatDate(post.publishedAt)}
          </time>
        )}
        <h3>{post.title}</h3>
        <p className="font-sans text-onyx/75">
          {post.excerpt || "No excerpt available yet."}
        </p>
      </div>
    </Link>
  );
}
