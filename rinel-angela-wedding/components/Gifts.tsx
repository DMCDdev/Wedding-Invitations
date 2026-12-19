import Image from "next/image";

export default function Gifts() {
  return (
    <section id="gifts" className="block gifts-themed" aria-label="Gifts">
      <div className="gifts-card">
        <Image
          className="gifts-botanical"
          src="/images/story-botanical.png"
          alt=""
          width={1344}
          height={756}
          aria-hidden
        />

        <div className="gifts-inner">
          <svg
            className="gifts-icon"
            viewBox="0 0 48 48"
            fill="none"
            aria-hidden
          >
            <rect x="7" y="18" width="34" height="22" rx="2" stroke="#86462a" strokeWidth="1.5" />
            <path d="M7 19 L24 31 L41 19" stroke="#86462a" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M24 14 C21 10, 15 11, 16 15 C17 18, 24 18, 24 18 C24 18, 31 18, 32 15 C33 11, 27 10, 24 14 Z" fill="#f1ddcd" stroke="#9f5830" strokeWidth="1.3" />
          </svg>

          <p className="gifts-kicker">A Note on Gifts</p>
          <h2>Gifts</h2>
          <span className="story-rule" aria-hidden />

          <p className="gifts-verse">
            With all that we have, we are truly blessed,
            <br />
            Your presence and prayer are that we request,
            <br />
            But if you desire to give nonetheless,
            <br />
            Monetary gift is one we suggest.
          </p>
        </div>
      </div>
    </section>
  );
}
