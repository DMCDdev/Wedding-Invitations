import Image from "next/image";
import type { ReactNode } from "react";

// The text on the plain paper. The entrance card and the full page both render this,
// sized from the same unit (--u), so the zoomed paper and the page match exactly.
export default function PaperCopy({ slot, asH1 = false }: { slot?: ReactNode; asH1?: boolean }) {
  const Name = asH1 ? "h1" : "p";
  return (
    <div className="paper-copy">
      <Image className="inner-crest" src="/images/crest.png" alt="" width={661} height={621} />
      <Name className="inner-names">Rinel &amp; Angela Kate</Name>
      <div className="inner-text">
        <p>Together with their families</p>
        <span className="rule" aria-hidden />
        <p>
          invite you to celebrate
          <br />
          the beginning of their forever.
        </p>
      </div>
      <p className="inner-save">SAVE THE DATE</p>
      <p className="inner-date">January 23, 2027 @ 9:00 AM</p>
      <div className="slot">{slot}</div>
    </div>
  );
}
