import { ArrowRight } from "lucide-react";

const FeaturedUpdates = () => {
  return (
    <section id="updates" className="relative bg-black py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* THE ADAS SHOW: the stand */}
          <a
            href="/blog/adas-show-2026"
            className="group relative rounded-2xl border border-white/15 bg-white/5 p-8 hover:border-white/30 transition-all"
          >
            <p className="text-2xl font-semibold text-white leading-relaxed flex items-center gap-3">
              <span>THE ADAS SHOW 2026, ARAI Pune, 3 December. Self-correction on the moving scene: the cars' own runs, without and with</span>
              <ArrowRight className="w-5 h-5 text-white/75 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </p>
          </a>

          {/* Embedded World India: the booth */}
          <a
            href="/blog/embeddedworld-india-2026-booth"
            className="group relative rounded-2xl border border-white/15 bg-white/5 p-8 hover:border-white/30 transition-all"
          >
            <p className="text-2xl font-semibold text-white leading-relaxed flex items-center gap-3">
              <span>Embedded World India 2026, Bengaluru, 17 to 19 November. Booth SP16: two live demos, and the talk</span>
              <ArrowRight className="w-5 h-5 text-white/75 group-hover:translate-x-1 transition-transform flex-shrink-0" />
            </p>
          </a>

        </div>
      </div>
    </section>
  );
};

export default FeaturedUpdates;
