import { Show } from "@/types/show";
import Link from "next/link";
import  Image from "next/image";

export function ShowCard({ show }: { show: Show }) {
  return (
    <article className="show-card">
      <Link href={`/shows/${show.id}`} className="card-link">
        <div className="poster">
          {show.image ? (
            <Image src={show.image.medium} alt="" width={210} height={280} sizes="(max-width: 440px) 100vw, 210px" />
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
