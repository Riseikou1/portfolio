import Image from "next/image";
import type { CSSProperties } from "react";
import { Water } from "./water";

export function Lake({ priority = false, moon = false }: { priority?: boolean; moon?: boolean }) {
  const name = moon ? "moon" : "night";
  const horizon = moon ? .78 : .69;
  return (
    <div className="lake" aria-hidden="true" style={{ "--horizon": horizon } as CSSProperties}>
      <div className="lake-print">
        <picture>
          {moon && <source media="(max-width: 700px)" srcSet="/ink/moon-small.webp" />}
          <Image src={`/ink/${name}.webp`} width={1672} height={941} alt="" unoptimized
            loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />
        </picture>
        <Water horizon={horizon} />
      </div>
    </div>
  );
}

export function Branch({ index }: { index: number }) {
  const name = (["plum", "bird", "arch"] as const)[index];
  return (
    <div className="branch" aria-hidden="true">
      <Image src={`/ink/${name}.webp`} alt="" width={1983} height={793} unoptimized />
    </div>
  );
}

export function Petals() {
  return <div className="petals" aria-hidden="true">{Array.from({length: 7}, (_, i) => <i key={i} />)}</div>;
}
