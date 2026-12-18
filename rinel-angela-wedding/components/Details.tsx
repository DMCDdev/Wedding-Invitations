import {
  BRIDE_SIDE,
  CEREMONY,
  DRESS_CODE,
  GROOM_SIDE,
  PARENTS,
  PRINCIPAL_SPONSORS,
  RECEPTION,
  SECONDARY_SPONSORS,
  type Role,
} from "@/lib/content";

function Roles({ roles }: { roles: Role[] }) {
  return (
    <dl className="roles">
      {roles.map((r) => (
        <div key={r.label} className="role">
          <dt>{r.label}</dt>
          {r.names.map((n) => (
            <dd key={n}>{n}</dd>
          ))}
        </div>
      ))}
    </dl>
  );
}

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
      <section className="detail">
        <h2>Dress Code</h2>
        <p className="dress-text">{DRESS_CODE.text}</p>
        <ul className="swatches" aria-label="Dress code colors">
          {DRESS_CODE.colors.map((c) => (
            <li key={c} style={{ background: c }} />
          ))}
        </ul>
      </section>

      <Venue title="Ceremony Venue" venue={CEREMONY} />

      <section className="detail">
        <h2>Entourage</h2>
        <div className="ent">
          <div className="group">
            <h3>Parents</h3>
            <Roles roles={PARENTS} />
          </div>

          <div className="ent-cols">
            <div className="group">
              <h3>Bride&rsquo;s Entourage</h3>
              <Roles roles={BRIDE_SIDE} />
            </div>
            <div className="group">
              <h3>Groom&rsquo;s Entourage</h3>
              <Roles roles={GROOM_SIDE} />
            </div>
          </div>

          <div className="group">
            <h3>Principal Sponsors</h3>
            <p className="sub">Ninong &amp; Ninang</p>
            <ul className="sponsors">
              {PRINCIPAL_SPONSORS.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>

          <div className="group">
            <h3>Secondary Sponsors</h3>
            <Roles roles={SECONDARY_SPONSORS} />
          </div>
        </div>
      </section>

      <Venue title="Reception Venue" venue={RECEPTION} />
    </div>
  );
}
