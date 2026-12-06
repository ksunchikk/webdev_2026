import { CastPerson, Show } from "@/types/show";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

const BASE_URL = "https://api.tvmaze.com";

export async function request(path: string): Promise<Response> {
  const response = await fetch(`${BASE_URL}${path}`, {
    cache: "no-cache",
  });

  if (response.status == 429) {
    throw new ApiError(
      response.status,
      `Ошибка ${response.status} по запросу ${path}`
    );
  }

  return response;
}

export async function getShows(): Promise<Show[]> {
  const response = await request("/shows?page=0");
  if (!response.ok)
    throw new ApiError(response.status, "Не удалось загрузить каталог");
  const shows: Show[] = await response.json();

  return shows.slice(0, 24);
}

export async function getShow(id: string): Promise<Show | null> {
  if (!/^\d+$/.test(id)) return null;
  const response = await request(`/shows/${id}`);
  if (response.status === 404) return null;
  if (!response.ok)
    throw new ApiError(response.status, "Не удалось загрузить сериал");

  return response.json();
}


export async function getCast(id: string): Promise<CastPerson[]> {
  const response = await request(`/shows/${id}/cast`);
  if (!response.ok)
    throw new ApiError(response.status, "Не удалось загрузить каст");
  const cast: CastPerson[] = await response.json();
  return cast.slice(0, 8);
}