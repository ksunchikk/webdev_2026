import { getCast, getShow } from "@/lib/api";
import { notFound } from "next/navigation";
import Image from "next/image";
import { CastList } from "@/components/CastList";
import { Suspense } from "react";
import { CastSection } from "@/components/CastSection";

export default async function ShowPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  // const show = await getShow(id);
  // await delay(2000);
  // const cast = await getCast(id);

  const [show] = await Promise.all([
    getShow(id),
  ])
  console.log(show);
  if (!show) notFound();
  return (
    <article>
      <div className="details">
        <h1>{show.name}</h1>
        <div className="poster details-poster">
          {
            show.image ? (<Image src={show.image.original as any} alt="" width={420} height={600} sizes="(max-width: 600px) 260px, 280px"/>) : <span>Нет постера</span>
          }
        </div>
      </div>
      <section>
        <h2>Актерский состав</h2>
        <Suspense fallback={<p role="status">Загружаем актеров...</p>} >
          <CastSection id={id} />
        </Suspense>
      </section>
    </article>
  );
}
