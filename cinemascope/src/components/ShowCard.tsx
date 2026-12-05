import { Show } from "@/types/show";
import Link from "next/link";

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="show-card">
      <Link href={`/shows/${show.id}`} className="card-link">
        <div className="poster">
          {show.image ? (
            <img src={show.image.medium} alt="" width={210} height={280} />
          ) : (
            <span>Нет постера</span>
          )}
        </div>
        <div className="card-body">
          <h2>{show.name}</h2>
          <p>{show.genres.join("   .   ") || "Жанр не указан"}</p>
          <p>Рейтинг: {show.rating.average ?? "-"}</p>
        </div>
      </Link>
    </article>
  );
}
