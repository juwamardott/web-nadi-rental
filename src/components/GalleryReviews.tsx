import Image from "next/image";
import { BadgeCheck, Instagram, Quote, Star } from "lucide-react";
import type { Dictionary } from "@/data/dictionary";
import { BUSINESS_INFO } from "@/data/bikes";

interface GalleryReviewsProps {
  dict: Dictionary;
}

interface Photo {
  src: string;
  width: number;
  height: number;
  captionIndex: number;
}

const PHOTOS: Photo[] = [
  { src: "/images/gallery/galeri-4.webp", width: 546, height: 800, captionIndex: 0 },
  { src: "/images/gallery/galeri-2.webp", width: 800, height: 651, captionIndex: 1 },
  { src: "/images/gallery/galeri-7.webp", width: 652, height: 800, captionIndex: 2 },
  { src: "/images/gallery/galeri-8.webp", width: 749, height: 800, captionIndex: 3 },
  { src: "/images/gallery/galeri-5.webp", width: 666, height: 800, captionIndex: 4 },
  { src: "/images/gallery/galeri-6.webp", width: 632, height: 800, captionIndex: 5 },
];

// CSS multi-column sengaja tidak dipakai: WebKit/iOS sering gagal menyeimbangkan
// kolom setelah gambar selesai dimuat (height:auto + loading="lazy"), sehingga
// muncul jarak kosong atau gambar yang belum tampil. Kolom flex dibagi manual
// berdasarkan rasio tinggi gambar agar tetap seimbang di semua browser.
function distributePhotos(photos: Photo[], columnCount: number): Photo[][] {
  const columns: Photo[][] = Array.from({ length: columnCount }, () => []);
  const heights = Array<number>(columnCount).fill(0);

  [...photos]
    .sort((a, b) => b.height / b.width - a.height / a.width)
    .forEach((photo) => {
      const shortest = heights.indexOf(Math.min(...heights));
      columns[shortest].push(photo);
      heights[shortest] += photo.height / photo.width;
    });

  return columns;
}

const MOBILE_COLUMNS = distributePhotos(PHOTOS, 2);
const DESKTOP_COLUMNS = distributePhotos(PHOTOS, 3);

function GalleryColumn({ photos, dict }: { photos: Photo[]; dict: Dictionary }) {
  return (
    <div className="flex min-w-0 flex-1 flex-col gap-3">
      {photos.map((photo) => (
        <figure
          key={photo.src}
          className="group relative overflow-hidden rounded-2xl border border-brand-border bg-white"
        >
          <Image
            src={photo.src}
            alt={dict.gallery.captions[photo.captionIndex]}
            width={photo.width}
            height={photo.height}
            priority={photo.captionIndex === 0}
            className="block h-auto w-full transition duration-500 group-hover:scale-105"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/70 via-transparent to-transparent" />
          {/* <figcaption className="absolute inset-x-0 bottom-0 p-3 text-xs font-semibold text-white">
            {dict.gallery.captions[photo.captionIndex]}
          </figcaption> */}
        </figure>
      ))}
    </div>
  );
}

export function GalleryReviews({ dict }: GalleryReviewsProps) {
  return (
    <section id="galeri" className="section-padding bg-brand-surface">
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">{dict.gallery.label}</span>
            <h2 className="heading-lg mt-4">{dict.gallery.title}</h2>
            <p className="mt-4 text-base leading-relaxed text-brand-muted">
              {dict.gallery.subtitle}
            </p>
          </div>
          <a
            href={BUSINESS_INFO.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-dark shrink-0"
          >
            <Instagram className="h-4 w-4" />
            {dict.gallery.instagramHandle}
          </a>
        </div>

        <div className="mt-10 flex gap-3 sm:hidden">
          {MOBILE_COLUMNS.map((photos, columnIndex) => (
            <GalleryColumn key={columnIndex} photos={photos} dict={dict} />
          ))}
        </div>

        <div className="mt-10 hidden gap-3 sm:flex">
          {DESKTOP_COLUMNS.map((photos, columnIndex) => (
            <GalleryColumn key={columnIndex} photos={photos} dict={dict} />
          ))}
        </div>

        <div className="mt-14">
          <h3 className="text-center text-xl font-extrabold text-brand-ink sm:text-2xl">
            {dict.gallery.testimonialsTitle}
          </h3>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {dict.gallery.testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="flex flex-col rounded-2xl border border-brand-border bg-white p-5 shadow-card"
              >
                <Quote className="h-7 w-7 text-brand" />
                <div className="mt-2 flex text-brand-hover">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star key={star} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">
                  “{testimonial.quote}”
                </p>
                <div className="mt-4 flex items-center gap-2.5 border-t border-brand-border pt-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-soft text-sm font-extrabold text-brand-ink">
                    {testimonial.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-extrabold text-brand-ink">
                      {testimonial.name}
                    </p>
                    <p className="flex items-center gap-1 text-[11px] font-medium text-brand-muted">
                      {testimonial.origin}
                      <span className="text-brand-border">•</span>
                      <BadgeCheck className="h-3 w-3 text-emerald-500" />
                      {dict.gallery.verified}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
