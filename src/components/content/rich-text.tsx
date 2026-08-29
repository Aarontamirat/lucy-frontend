import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";

const STRAPI_URL = (
  process.env.STRAPI_URL ??
  process.env.NEXT_PUBLIC_STRAPI_URL ??
  "http://localhost:1337"
).replace(/\/$/, "");

interface RichTextProps {
  value?: string | null;
  className?: string;
}

export function RichText({ value, className = "" }: RichTextProps) {
  if (!value) return null;

  return (
    <div
      className={`prose prose-neutral dark:prose-invert max-w-none ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          img: ({ src, alt }) => {
            if (!src) return null;

            // Ensure absolute URL if Strapi outputs relative paths like /uploads/image.jpg
            const imageUrl = src.startsWith("http")
              ? src
              : `${STRAPI_URL}${src}`;

            return (
              <span className="my-8 block overflow-hidden rounded-2xl border border-(--border) bg-(--surface-muted)">
                <img
                  src={imageUrl}
                  alt={alt || "Article content image"}
                  className="w-full h-auto object-cover max-h-[500px]"
                  loading="lazy"
                />
              </span>
            );
          },
        }}>
        {value}
      </ReactMarkdown>
    </div>
  );
}
