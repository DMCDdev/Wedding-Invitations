import Image from "next/image";
import { RECEPTION } from "@/lib/content";
import DressToCeremony from "./DressToCeremony";
import OurStory from "./OurStory";

export default function Details() {
  return (
    <div id="details" className="details">
      <DressToCeremony />
      <OurStory />
      <section className="detail reception-themed">
        <Image
          className="reception-bg-img"
          src="/images/reception-venue.jpg"
          alt="Watercolor illustration of Diocesan Pastoral Center reception venue"
          width={1344}
          height={756}
        />
        <div className="ceremony-foreground reception-foreground">
          <h2>Reception Venue</h2>
          <p className="venue-name">{RECEPTION.name}</p>
          <p className="venue-place">{RECEPTION.place}</p>
        </div>
      </section>
    </div>
  );
}
