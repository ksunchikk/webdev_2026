import { CastPerson } from "@/types/show";

export function CastList({ cast }: { cast: CastPerson[]}) {
    if (!cast.length) return <p>Актерский состав не найден</p>

    return (
        <ul className="cast-grid">
            {
                cast.map(({person, character}) => (
                    <li key={`${person.id}-${character.id}`}>
                        <strong>{person.name}</strong>
                        <span className="muted">{character.name}</span>
                    </li>
                ))
            }
        </ul>
    )
}