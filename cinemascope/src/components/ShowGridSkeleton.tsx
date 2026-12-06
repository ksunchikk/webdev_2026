export default function ShowGridSkeleton() {
    return (
        <div className="show-grid">
            {
                Array.from({ length: 12 }, (_, index) => {
                    return (<div className="show-card" key={index}>
                        <div className="poster skeleton"></div>
                        <div className="card-body">
                            <div className="skeleton skeleton-line"></div>
                            <div className="skeleton skeleton-line"></div>
                        </div>
                    </div>
                    )
                }
                )
            }
        </div>
    )
}