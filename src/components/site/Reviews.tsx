import review1 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.41 PM.jpeg";
import review2 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.41 PM (1).jpeg";
import review3 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.41 PM (2).jpeg";
import review4 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM.jpeg";
import review5 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (1).jpeg";
import review6 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (2).jpeg";
import review7 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (3).jpeg";
import review8 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (4).jpeg";
import review9 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (5).jpeg";
import review10 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.42 PM (6).jpeg";
import review11 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.43 PM.jpeg";
import review12 from "@/assets/images/WhatsApp Image 2026-12-03 at 9.51.43 PM (1).jpeg";
import { Reveal } from "./Reveal";

const reviews = [
  { image: review1, top: 64, bottom: 164 },
  { image: review2, top: 64, bottom: 164 },
  { image: review3, top: 64, bottom: 164 },
  { image: review4, top: 64, bottom: 164 },
  { image: review5, top: 64, bottom: 164 },
  { image: review6, top: 64, bottom: 164 },
  { image: review7, top: 64, bottom: 164 },
  { image: review8, top: 64, bottom: 164 },
  { image: review9, top: 64, bottom: 164 },
  { image: review10, top: 64, bottom: 164 },
  { image: review11, top: 64, bottom: 164 },
  { image: review12, top: 64, bottom: 164 },
];

type Review = (typeof reviews)[number];

export function Reviews() {
  return (
    <section id="reviews" className="relative overflow-hidden bg-blush-glow py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 dotted-bg opacity-20" />
      <div className="relative mx-auto max-w-6xl px-5">
        <Reveal className="text-center">
          <h2 className="text-4xl font-bold text-primary-deep sm:text-5xl">Some of My Reviews</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            بعض الحالات التي ساعدناها على الوصول إلى أهدافها وتحقيق نتائج صحية أفضل.
          </p>
        </Reveal>

        <div className="mt-14 columns-2 gap-4 sm:columns-3 sm:gap-5 lg:columns-4">
          {reviews.map(({ image, top, bottom }, index) => (
            <Reveal
              key={image}
              delay={(index % 4) * 70}
              className="mb-4 break-inside-avoid sm:mb-5"
            >
              <figure className="overflow-hidden rounded-[1.5rem] border border-border bg-card p-2 shadow-card transition-transform duration-300 hover:-translate-y-1">
                <ReviewImage
                  review={{ image, top, bottom }}
                  alt={`رسالة من إحدى العميلات ${index + 1}`}
                />
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewImage({
  review,
  alt,
}: {
  review: Review;
  alt: string;
}) {
  const { image, top, bottom } = review;
  return (
    <div
      className="relative overflow-hidden rounded-[1rem]"
      style={{ aspectRatio: `591 / ${1280 - top - bottom}` }}
    >
      <img
        src={image}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 size-full object-cover"
        style={{
          objectPosition: `center ${top + bottom === 0 ? 0 : (top / (top + bottom)) * 100}%`,
        }}
      />
    </div>
  );
}
