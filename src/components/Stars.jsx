export default function Stars({ rating }) {
    const rounded = Math.round(rating);

    return (
        <span className="stars" aria-label={`Rated ${rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((n) => (
                <span key={n} className={n <= rounded ? "star filled" : "star"}>
                    ★
                </span>
            ))}
            <span className="rating-number">{rating}</span>
        </span>
    );
}