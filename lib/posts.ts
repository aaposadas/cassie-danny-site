import {type PortableTextBlock, type SanityDocument} from "next-sanity";

export type PostCategory = "devotional" | "update";

export type PostListItem = SanityDocument & {
  title: string;
  slug: {
    current: string;
  };
  excerpt?: string;
  publishedAt?: string;
  mainImage?: {
    asset?: {
      _id: string;
      url: string;
    };
    alt?: string;
  };
};

export type PostDetail = PostListItem & {
  body?: PortableTextBlock[];
};

export const sanityFetchOptions = {next: {revalidate: 30}};

const POST_LIST_FIELDS = `{
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  mainImage{
    asset->{
      _id,
      url
    },
    alt
  }
}`;

export const POSTS_BY_CATEGORY_QUERY = `*[
  _type == "post"
  && defined(slug.current)
  && $category in categories[]->slug.current
]|order(publishedAt desc)[0...12]${POST_LIST_FIELDS}`;

export const POST_BY_CATEGORY_AND_SLUG_QUERY = `*[
  _type == "post"
  && slug.current == $slug
  && $category in categories[]->slug.current
][0]{
  _id,
  title,
  slug,
  excerpt,
  publishedAt,
  mainImage{
    asset->{
      _id,
      url
    },
    alt
  },
  body
}`;

export const SLUGS_BY_CATEGORY_QUERY = `*[
  _type == "post"
  && defined(slug.current)
  && $category in categories[]->slug.current
]{ "slug": slug.current }`;

export function formatDate(date?: string) {
  if (!date) {
    return null;
  }

  return new Date(date).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}
