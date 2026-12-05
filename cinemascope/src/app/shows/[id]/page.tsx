import { getShow } from "@/lib/api";
import { notFound } from "next/navigation";

export default async function ShowPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const show = await getShow(id);
  console.log(show);
  if (!show) notFound();
  return <h1>{show.name}</h1>;
}
