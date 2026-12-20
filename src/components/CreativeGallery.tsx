import React from "react";

export default function CreativeGallery({
  samples,
}: {
  samples: import("../types/portfolio").CreativeSample[];
}) {
  return (
    <section
      id="creative"
      aria-labelledby="creative-title"
      className="editorial-section max-w-7xl mx-auto px-6 lg:px-10"
    >
      <p className="text-sm font-bold uppercase tracking-widest text-toon-pink">
        03 / Creative portfolio
      </p>
      <h2 id="creative-title" className="editorial-section-title mb-4">
        Creative archive.
      </h2>
      <p className="max-w-2xl mb-8">
        Selected campaign visuals and project imagery from the portfolio.
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {samples.map((sample) => (
          <figure
            key={sample.title}
            className="overflow-hidden rounded-sm border border-toon-dark dark:border-white bg-white dark:bg-toon-dark"
          >
            <a
              href={sample.image}
              target="_blank"
              rel="noreferrer"
              aria-label={"Open " + sample.title + " in a new tab"}
            >
              <img
                src={sample.image}
                alt={sample.title}
                loading="lazy"
                decoding="async"
                className="w-full aspect-square object-contain bg-toon-light"
              />

              <div className="p-4 border-t border-current">
                <p className="text-xs uppercase tracking-widest font-bold">
                  {sample.category}
                </p>
                <p className="font-heading text-2xl">{sample.title}</p>
                <span className="text-xs underline">Open full image</span>
              </div>
            </a>
          </figure>
        ))}
      </div>
    </section>
  );
}
