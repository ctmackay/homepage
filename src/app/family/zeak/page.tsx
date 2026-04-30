import { listZeakPhotos } from "@/lib/private-media";

const tiers = ["S", "A", "B", "C"];

export default async function ZeakTierListPage() {
  const photos = await listZeakPhotos();

  return (
    <section className="page-shell">
      <div className="family-toolbar">
        <div>
          <p className="eyebrow">Family only</p>
          <h1>Zeak Tier List</h1>
        </div>
        <form action="/api/family/logout" method="post">
          <button className="button secondary" type="submit">
            Lock
          </button>
        </form>
      </div>
      <p className="lead">
        Add photos to <code>private/family/zeak</code> on the server. They are served only after family authentication.
      </p>
      <div className="tier-board">
        {tiers.map((tier, index) => (
          <div className="tier-row" key={tier}>
            <div className="tier-label">{tier}</div>
            <div className="tier-items">
              {photos
                .filter((_, photoIndex) => photoIndex % tiers.length === index)
                .map((photo) => (
                  <figure className="tier-photo" key={photo.name}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={photo.url} alt={photo.name.replace(/\.[^.]+$/, "")} />
                    <figcaption>{photo.name.replace(/\.[^.]+$/, "")}</figcaption>
                  </figure>
                ))}
              {photos.length === 0 ? <span className="empty-state">No private photos uploaded yet.</span> : null}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
