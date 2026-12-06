import { getCast } from "@/lib/api";
import { CastList } from "./CastList";

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function CastSection({id}) {
    await delay(4000);
    const cast = await getCast(id);
    return <CastList cast={cast} />;
}