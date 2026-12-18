import { RECEPTION } from "@/lib/content";
import DressToCeremony from "./DressToCeremony";
import EntouragePews from "./EntouragePews";

function Venue({ title, venue }: { title: string; venue: { name: string; place: string } }) {
  return (
    <section className="detail">
      <h2>{title}</h2>
      <p className="venue-name">{venue.name}</p>
      <p className="venue-place">{venue.place}</p>
    </section>
  );
}

export default function Details() {
  return (
    <div id="details" className="details">
      <DressToCeremony />
      <EntouragePews />
      <Venue title="Reception Venue" venue={RECEPTION} />
    </div>
  );
}
