import type { CSSProperties } from "react";

// Keep real words in the document. Offsets follow the reading order even
// when lines wrap differently on a phone or when text is enlarged.
export function InkText({ children }: { children: string }) {
  let offset = 0;
  return children.split(" ").map((word, index) => {
    const style = {
      "--at": offset / children.length,
      "--length": word.length / children.length,
    } as CSSProperties;
    offset += word.length + 1;
    return <span key={index}>{index > 0 && " "}<span className="written" style={style}>{word}</span></span>;
  });
}
