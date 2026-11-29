import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      aria-label="SOVA Premium textiles for hotels and cabins"
      className="
        relative isolate
        min-h-[600px]
        h-[100svh]
        w-full
        overflow-hidden
        bg-[#172b3b]
        text-white
      "
    >
      {/* BACKGROUND IMAGE */}
      <img
        src="/images/hero/winter_3.jpg"
        alt="SOVA luxury white bedding in Norwegian mountains"
        fetchPriority="high"
        className="
    absolute inset-0
    z-0
    h-full w-full
    object-cover
    object-center
  "
      />

      {/* SUBTLE OVERLAY */}
      <div
        className="
          absolute inset-0 z-10
          bg-gradient-to-r
          from-[#10283b]/15
          via-[#10283b]/[0.02]
          to-transparent
          pointer-events-none
        "
      />

      {/* CONTENT CONTAINER */}
      <div
        className="
          absolute inset-0 z-20
          mx-auto
          w-full max-w-[1600px]
          px-[clamp(24px,4.4vw,64px)]
        "
      >
        {/* LEFT TEXT */}
        <div
          className="
            absolute
            left-[clamp(24px,4.4vw,64px)]
            top-1/2
            flex
            w-[min(1600px,85vw)]
            -translate-y-1/2
            flex-col
            items-start
          "
        >
          {/* EYEBROW */}
          <p
            className="
              mb-5
              text-[11px]
              font-light
              uppercase
              tracking-[4px]
              text-white
              sm:text-[12px]
            "
          >
            The Art of
          </p>

          {/* HEADING */}
          <h1
            className="
              font-serif
              text-[clamp(38px,4.3vw,62px)]
              font-normal
              uppercase
              leading-[1.04]
              tracking-[-1.5px]
              text-white
            "
          >
            Exceptional
            <br />
            Rest
          </h1>

          {/* GOLD LINE */}
          <div
            className="
              my-6
              h-[2px]
              w-[55px]
              bg-[#c4a878]
            "
          />

          {/* DESCRIPTION */}
          <p
            className="
              max-w-[390px]
              text-[clamp(13px,1.2vw,17px)]
              font-light
              leading-[1.5]
              text-white
            "
          >
            Premium bedding solutions
            <br />
            for boutique hotels and exclusive hytter
            <br />
            in Norway and beyond.
          </p>

          {/* BUTTON */}
          <a
            href="#discover-sova"
            className="
              group
              mt-6
              inline-flex
              min-h-[52px]
              min-w-[220px]
              items-center
              justify-between
              gap-6
              bg-[#bba276]
              px-6
              py-3
              text-[11px]
              font-semibold
              uppercase
              tracking-[1.3px]
              text-[#1d3040]
              transition-colors
              duration-300
              hover:bg-[#d2bd98]
            "
          >
            <span>Discover SOVA</span>

            <ArrowRight
              size={19}
              strokeWidth={1.5}
              className="
                transition-transform
                duration-300
                group-hover:translate-x-2
              "
            />
          </a>
        </div>
      </div>
    </section>
  );
}
