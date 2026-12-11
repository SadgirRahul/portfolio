import { skills } from '../data.js';

// Every skill from data.js, once, scrolling across a black band.
const items = [...new Set(skills.flatMap((group) => group.items))];

function Row() {
  return (
    <ul className="flex flex-none items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center whitespace-nowrap">
          <span className="px-5 font-display text-lg font-bold uppercase tracking-wide text-paper sm:text-xl">
            {item}
          </span>
          <span className="text-brut-yellow" aria-hidden="true">
            ✦
          </span>
        </li>
      ))}
    </ul>
  );
}

export default function Marquee() {
  return (
    // The outer box clips the tilted band so it never widens the page.
    <div className="overflow-hidden py-4" aria-hidden="true">
      <div className="-mx-4 -rotate-1 overflow-hidden border-y-3 border-ink bg-ink py-3">
        <div className="flex w-max animate-marquee">
          <Row />
          <Row />
        </div>
      </div>
    </div>
  );
}
