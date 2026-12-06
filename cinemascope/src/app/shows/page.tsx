import { ShowCard } from "@/components/ShowCard";
import { getShows } from "@/lib/api";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default async function ShowsPage() {
  await delay(2000);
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
