import { Reveal } from "../motion/reveal";
import { ClaimsJourney } from "./claims-journey";

export default function ClaimsContainer({ home: home }: any) {
  return (
    <div>
      {/* Premium Claims Journey Progression Track */}
      <section className="bg-(--foreground) text-(--ink) relative overflow-hidden border-y border-white/5">
        <div
          aria-hidden="true"
          className="absolute top-0 left-1/4 size-125 rounded-full bg-(--action)/5 blur-[140px] pointer-events-none"
        />
        <div className="shell relative z-10 py-24 lg:py-32">
          <Reveal>
            {home?.claimsHeading ? (
              <p className="eyebrow text-emerald-400 tracking-widest uppercase font-bold text-xs">
                {home.claimsHeading.eyebrow}
              </p>
            ) : null}
            {home?.claimsHeading?.title ? (
              <h2 className="mt-4 max-w-2xl font-serif text-3xl font-extrabold tracking-tight sm:text-4xl">
                {home.claimsHeading.title}
              </h2>
            ) : null}
            <div className="mt-4 h-1 w-12 rounded-full bg-(--action)" />
          </Reveal>

          <div className="mt-16">
            <ClaimsJourney steps={home?.claimsSteps} />
          </div>
        </div>
      </section>
    </div>
  );
}
