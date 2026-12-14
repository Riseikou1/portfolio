import Image from "next/image";
import { Water } from "./water";

export function Lake({ priority = false, moon = false }: { priority?: boolean; moon?: boolean }) {
  const name = moon ? "moon" : "night";
  return (
    <div className="lake" aria-hidden="true">
      <div className="lake-print">
        <picture>
          <source media="(max-width: 700px)" srcSet={`/ink/${name}-small.webp`} />
          <Image src={`/ink/${name}.webp`} width={1672} height={941} alt="" unoptimized
            loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
        </picture>
        <Water horizon={moon ? .78 : .69} />
      </div>
    </div>
  );
}

// Each stroke follows the actual contour of its branch, from bark to buds.
const strokes = {
  plum: [
    "M-100 285 Q165 220 330 340 T645 375 Q743 240 880 370 T1145 465 Q1320 590 1420 510 T1630 505 T2060 590",
    "M310 286 Q425 250 565 173 T690 -20 M535 190 L765 119",
    "M355 360 Q365 510 600 585 M1000 417 Q1250 442 1390 286 M1440 500 L1630 692",
  ],
  arch: [
    "M-100 665 Q0 517 181 538 T545 387 Q587 260 788 298 T1090 321 Q1330 433 1550 484 T2070 612",
    "M52 532 Q222 310 374 319 T672 110 M261 320 L226 186 L325 96 M169 445 L34 430",
    "M525 267 L624 47 M575 216 L863 134 M365 458 L349 733 M520 389 L540 636 M591 304 L654 526",
  ],
  bird: [
    "M2050 373 Q1870 210 1630 392 T1320 430 Q1220 384 1050 506 T750 464 Q647 434 565 562 T240 605 L-80 735",
    "M1570 366 Q1740 125 1440 48 M1590 210 L1740 141 M270 576 Q410 474 245 274 M321 478 L109 382 M810 515 L735 755",
    "M1515 380 L1320 310 L1245 250",
  ],
};

export function Branch({ index }: { index: number }) {
  const name = (["plum", "bird", "arch"] as const)[index];
  const mask = `bough-${index}`;
  return (
    <div className="branch" data-group="" aria-hidden="true">
      <svg viewBox="0 0 1983 793" fill="none">
        <defs>
          <mask id={mask}>
            <rect width="100%" height="100%" fill="white" className="settled" />
            {strokes[name].map((d, i) => (
              <path key={d} d={d} stroke="white" strokeWidth={i === 0 ? 340 : 178}
                strokeLinecap="round" className="stroke" pathLength="1" />
            ))}
          </mask>
        </defs>
        <image href={`/ink/${name}.webp`} width="1983" height="793" mask={`url(#${mask})`} />
      </svg>
    </div>
  );
}

export function Petals() {
  return <div className="petals" aria-hidden="true">{Array.from({length: 7}, (_, i) => <i key={i} />)}</div>;
}
