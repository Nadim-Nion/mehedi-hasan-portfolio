import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
export function Hero() {
  return (
    <section id="Home" className="hero relative overflow-hidden text-white">
      <img
        src="11.webp"
        alt="Mehedi collecting a pond sample with a net"
        className="absolute right-0 bottom-0 w-full h-[51%] md:h-full md:w-[56%] object-cover object-[50%_58%]"
      />
      <div className="wash absolute inset-0" />
      <svg
        className="absolute bottom-0 left-0 w-[56%] opacity-20 pointer-events-none"
        viewBox="0 0 700 210"
        aria-hidden="true"
      >
        {Array.from({ length: 18 }, (_, i) => (
          <path
            key={i}
            d={
              "M-10 " +
              (45 + i * 8) +
              " Q160 " +
              (225 + i * 6) +
              " 360 " +
              (146 + i * 7) +
              " T720 " +
              (194 + i * 5)
            }
            stroke="#8ad5bd"
            fill="none"
          />
        ))}
      </svg>
      <div className="wrap relative py-14 md:py-28 pb-80 md:pb-30 intro">
        <p className="label flex items-center gap-3">
          <span className="w-9 h-px bg-current" />
          Fisheries &amp; Aquaculture
        </p>
        <h1 className="mt-6 mb-7">
          Mehedi <i>Hasan</i>
        </h1>
        <p className="text-lg md:text-xl text-white/85 max-w-md md:w-[46%] leading-relaxed">
          I study fish nutrition and aquatic health, with experience monitoring
          marine fisheries in Bangladesh.
        </p>
        <div className="flex flex-wrap gap-3 mt-9">
          <a className="btn lime" href="#Research">
            Explore research <ArrowDown size={17} />
          </a>
          <a href="#About" className="btn ghost">
            About me <ArrowUpRight size={17} />
          </a>
        </div>
        <p className="absolute bottom-6 right-0 flex gap-2 items-center text-sm">
          <MapPin size={16} /> Bangladesh
        </p>
      </div>
    </section>
  );
}
