import type { ReactNode } from "react";

/**
 * The photo header shared with the front pages (owner design B, 2026-11-29). The picture is served by the
 * front page application, which is where visitors are. No words go on the picture.
 */
export function PacBand({ title, lead, image, children }: { title: ReactNode; lead: string; image: string; children?: ReactNode }) {
  return <>
    <header className="pac-band">
      <div className="pac-band-text"><h1>{title}</h1><p>{lead}</p></div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="pac-band-picture" src={image} alt="" />
    </header>
    {children ? <details className="pac-more"><summary>Read more</summary>{children}</details> : null}
  </>;
}
