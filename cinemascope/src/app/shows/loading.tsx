import ShowGridSkeleton from "@/components/ShowGridSkeleton";

export default function Loading() {
    return (
        <section>
    <p role="status">Загружаем сериалы...</p>
    <ShowGridSkeleton />
    </section>
)
}