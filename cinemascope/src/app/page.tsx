import Link from "next/link";

export default function Home() {
  return (
    <section className="hero">
      <p className="eyebrow">CinemaScope</p>
      <h1>Найдите свой сериал</h1>
      <p>Каталог, подробная информация и поиск (?)</p>
      <Link className="button" href="/shows">
        Открыть каталог
      </Link>
    </section>
  );
}
