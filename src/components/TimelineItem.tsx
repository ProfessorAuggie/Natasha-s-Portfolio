import type { experience } from "../data";
import { ChevronDown } from "lucide-react";

export default function TimelineItem({
  item,
  index,
}: {
  item: (typeof experience)[number];
  index: number;
}) {
  return (
    <details open={index === 0} className="group border-t border-current">
      <summary className="cursor-pointer grid grid-cols-[1fr_auto] md:grid-cols-[25%_1fr_auto] items-center gap-2 py-6">
        <span className="editorial-kicker col-span-2 md:col-span-1">
          {item.timeline}
        </span>
        <span className="font-heading text-3xl">
          {item.role} · {item.company}
        </span>
        <ChevronDown className="group-open:rotate-180" />
      </summary>
      <div className="md:ml-[25%] max-w-3xl pb-8 leading-relaxed">
        <p>{item.body}</p>
        {item.contributions?.map((entry) => (
          <p key={entry.title} className="mt-4">
            <strong>{entry.title}. </strong>
            {entry.detail}
          </p>
        ))}
        {item.projects?.map((project) => (
          <div key={project.name} className="mt-5">
            <p>{project.detail}</p>
            <div className="flex gap-4 underline my-4">
              <a href={project.link}>Store</a>
              <a href={project.instagram}>Instagram</a>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {project.gallery.map((image, i) => (
                <a key={image} href={image}>
                  <img
                    loading="lazy"
                    className="aspect-square object-cover"
                    src={image}
                    alt={project.name + " photo " + (i + 1)}
                  />
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </details>
  );
}
