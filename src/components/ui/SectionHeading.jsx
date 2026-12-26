import Reveal from "./Reveal.jsx";

export default function SectionHeading({ title, kicker }) {
  return (
    <Reveal className="flex flex-wrap items-end justify-between gap-10 mb-14">
      <h2 className="font-display font-semibold text-3xl sm:text-4xl lg:text-[2.6rem] leading-tight text-white max-w-xl">
        {title}
      </h2>
      {kicker && (
        <p className="font-display font-semibold text-ember-400 text-sm sm:text-base max-w-sm sm:text-right leading-relaxed">
          {kicker}
        </p>
      )}
    </Reveal>
  );
}
