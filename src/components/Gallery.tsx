import { ArrowLeft, ArrowRight } from "lucide-react";
import { photos } from "../data/portfolio";
import { useState } from "react";
import { PreviewDialog } from "./PreviewDialog";
const categories = ["All", ...new Set(photos.map((photo) => photo.category))];
export function Gallery() {
  const [filter, setFilter] = useState("All");
  const [slide, setSlide] = useState<number | null>(null);
  const gallery = photos.filter(
    (photo) => filter === "All" || photo.category === filter,
  );
  const step = (n: number) =>
    setSlide((i) =>
      i === null ? null : (i + n + gallery.length) % gallery.length,
    );

  return (
    <section id="Gallery" className="wrap">
      <small>Gallery</small>
      <h2>Fieldwork &amp; campus life</h2>
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((f) => (
          <button
            key={f}
            aria-pressed={filter === f}
            className="tag aria-pressed:bg-teal-900 aria-pressed:text-white"
            onClick={() => setFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {gallery.map(({ src, title }, i) => (
          <button
            key={src}
            className="group relative overflow-hidden rounded-xl"
            onClick={() => setSlide(i)}
          >
            <img
              loading="lazy"
              className="w-full aspect-[3/2] object-cover transition duration-500 group-hover:scale-105"
              src={src}
              alt={title}
            />
            <span className="absolute bottom-0 left-0 w-full pt-12 p-4 text-left bg-linear-to-t from-black/80 to-transparent text-white">
              {title}
            </span>
          </button>
        ))}
      </div>
      {slide !== null && (
        <PreviewDialog
          title={gallery[slide].title}
          onClose={() => setSlide(null)}
          onStep={step}
        >
          {" "}
          <img
            className="min-h-0 flex-1 object-contain bg-black"
            src={gallery[slide].src}
            alt={gallery[slide].title}
          />
          <div className="flex justify-center gap-6 items-center py-2">
            <button aria-label="Previous photo" onClick={() => step(-1)}>
              <ArrowLeft />
            </button>
            {slide + 1} / {gallery.length}
            <button aria-label="Next photo" onClick={() => step(1)}>
              <ArrowRight />
            </button>
          </div>
        </PreviewDialog>
      )}
    </section>
  );
}
