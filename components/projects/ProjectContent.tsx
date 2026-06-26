"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { PortableText } from "@portabletext/react";
import { urlForImage } from "@/sanity/lib/image";
import type { ContentBlock } from "@/types";

const ptComponents = {
  block: {
    normal: ({ children }: { children?: React.ReactNode }) => (
      <p className="text-base text-muted leading-relaxed">{children}</p>
    ),
    h2: ({ children }: { children?: React.ReactNode }) => (
      <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mt-12 mb-4">{children}</h2>
    ),
    h3: ({ children }: { children?: React.ReactNode }) => (
      <h3 className="text-xl font-medium mt-8 mb-3">{children}</h3>
    ),
  },
};

interface ProjectContentProps {
  content: ContentBlock[];
}

export function ProjectContent({ content }: ProjectContentProps) {
  if (!content?.length) return null;

  return (
    <div className="px-6 md:px-10 lg:px-14 py-16 md:py-24 space-y-20">
      {content.map((block) => {
        if (block._type === "textBlock") {
          return (
            <motion.div
              key={block._key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-8 md:gap-16"
            >
              {block.label && (
                <div className="shrink-0">
                  <p className="text-xs uppercase tracking-widest text-muted">{block.label}</p>
                </div>
              )}
              <div className="space-y-4">
                {block.heading && (
                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-snug">
                    {block.heading}
                  </h2>
                )}
                {block.body && (
                  <p className="text-base text-muted leading-relaxed whitespace-pre-line">{block.body}</p>
                )}
              </div>
            </motion.div>
          );
        }

        if (block._type === "imageBlock") {
          const url = block.image ? urlForImage(block.image).width(1600).url() : null;
          return (
            <motion.div
              key={block._key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {block.label && (
                <p className="text-xs uppercase tracking-widest text-muted mb-4">{block.label}</p>
              )}
              <div className="relative w-full aspect-video bg-surface overflow-hidden">
                {url ? (
                  <Image src={url} alt={block.caption || ""} fill sizes="100vw" className="object-cover" />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-stone-200 to-zinc-300" />
                )}
              </div>
              {block.caption && (
                <p className="text-xs text-muted mt-3">{block.caption}</p>
              )}
            </motion.div>
          );
        }

        if (block._type === "imageRow") {
          const images = block.images || [];
          return (
            <motion.div
              key={block._key}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              {block.label && (
                <p className="text-xs uppercase tracking-widest text-muted mb-4">{block.label}</p>
              )}
              <div
                className={`grid gap-4 ${
                  images.length === 2 ? "grid-cols-2" : "grid-cols-3"
                }`}
              >
                {images.map((img, i) => {
                  const url = img ? urlForImage(img).width(900).url() : null;
                  return (
                    <div key={i} className="relative aspect-[4/5] bg-surface overflow-hidden">
                      {url ? (
                        <Image src={url} alt="" fill sizes="50vw" className="object-cover" />
                      ) : (
                        <div className="absolute inset-0 bg-stone-200" />
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          );
        }

        if (block._type === "block") {
          return (
            <motion.div
              key={block._key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-2xl space-y-4"
            >
              <PortableText value={[block as never]} components={ptComponents} />
            </motion.div>
          );
        }

        return null;
      })}
    </div>
  );
}
