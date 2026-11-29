import { Menu, Search, Globe2, ChevronDown } from "lucide-react";

export default function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-50 w-full">
      <div
        className="
        relative mx-auto
        flex h-[76px]
        w-full max-w-[1600px]
        items-start justify-between
        px-[clamp(24px,4.4vw,64px)]
        pt-3
      "
      >
        {/* Left: Hamburger menu */}
        <button
          type="button"
          aria-label="Open menu"
          className="flex h-10 w-10 items-center justify-center text-white transition-opacity hover:opacity-70"
        >
          <Menu size={27} strokeWidth={1.5} />
        </button>

        {/* Center: SOVA logo */}
        <a
          href="/"
          aria-label="SOVA Home"
          className="
            absolute left-1/2 top-[2px]
            flex -translate-x-1/2
            flex-col items-center
            whitespace-nowrap text-white
          "
        >
          <span
            className="
            font-serif text-[38px]
            leading-none tracking-[-2px]
          "
          >
            SOVA<sup className="ml-1 text-[9px]">®</sup>
          </span>

          <span
            className="
            mt-1.5 text-[9px]
            font-light uppercase
            tracking-[2px]
          "
          >
            Norwegian Textile House
          </span>
        </a>

        {/* Right: Navigation actions */}
        <div className="flex items-center gap-3 sm:gap-5">
          {/* Search */}
          <button
            type="button"
            aria-label="Search"
            className="text-white transition-opacity hover:opacity-70"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>

          {/* Language */}
          <button
            type="button"
            aria-label="Select language"
            className="flex items-center gap-1.5 text-white"
          >
            <Globe2 size={18} strokeWidth={1.5} />

            <span className="text-[10px] tracking-wide">EN</span>

            <ChevronDown size={12} />
          </button>

          {/* Private Enquiry */}
          <a
            href="#private-enquiry"
            className="
              hidden sm:inline-flex
              items-center justify-center
              min-h-[34px]
              border border-white/70
              px-4
              text-[10px]
              font-light uppercase
              tracking-[0.8px]
              text-white
              transition-colors
              hover:bg-white hover:text-[#172b3b]
            "
          >
            Private Enquiry
          </a>
        </div>
      </div>
    </header>
  );
}
