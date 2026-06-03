import Image from "next/image";
import {
  PortableText,
  type PortableTextBlock,
  type PortableTextComponents,
} from "next-sanity";
import {urlForImage} from "@/lib/sanity";

const portableTextComponents: PortableTextComponents = {
  types: {
    image: ({value}) => {
      if (!value?.asset) {
        return null;
      }

      return (
        <div className="my-10 overflow-hidden rounded-3xl">
          <Image
            src={urlForImage(value).width(1200).height(700).fit("crop").url()}
            alt={value.alt || "Post image"}
            width={1200}
            height={700}
            className="h-auto w-full object-cover"
          />
        </div>
      );
    },
  },
  block: {
    normal: ({children}) => (
      <p className="mb-6 font-sans text-lg leading-8 text-onyx/80">{children}</p>
    ),
    h2: ({children}) => <h2 className="mt-12 mb-4">{children}</h2>,
    h3: ({children}) => <h3 className="mt-10 mb-3">{children}</h3>,
    blockquote: ({children}) => (
      <blockquote className="my-8 border-l-4 border-plum pl-6 font-serif text-2xl text-onyx/80">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({children}) => (
      <ul className="mb-6 list-disc space-y-3 pl-6 font-sans text-lg leading-8 text-onyx/80">
        {children}
      </ul>
    ),
    number: ({children}) => (
      <ol className="mb-6 list-decimal space-y-3 pl-6 font-sans text-lg leading-8 text-onyx/80">
        {children}
      </ol>
    ),
  },
  listItem: {
    bullet: ({children}) => <li>{children}</li>,
    number: ({children}) => <li>{children}</li>,
  },
};

export default function PostBody({value}: {value: PortableTextBlock[]}) {
  return <PortableText value={value} components={portableTextComponents} />;
}
