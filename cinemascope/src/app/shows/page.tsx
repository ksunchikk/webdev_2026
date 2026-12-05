import { ShowCard } from "@/components/ShowCard";
import { getShows } from "@/lib/api";

export default async function ShowsPage() {
  const shows = await getShows();
  return (
    <section>
      <h1>Каталог сериалов</h1>
      <p></p>
      <div className="show-grid">
        {shows.map((show) => (
          <ShowCard show={show} key={show.id} />
        ))}
      </div>
    </section>
  );
}
