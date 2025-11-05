// src/components/PokemonCard.js
export default function PokemonCard({ name, image, types }) {
    return (
        <div
            style={{
                border: "2px solid #e0e0e0",
                borderRadius: "16px",
                padding: "16px",
                textAlign: "center",
                backgroundColor: "#fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.05)",
                transition: "transform 0.2s",
                cursor: "default",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
            <img
                src={image}
                alt={name}
                style={{
                    width: "120px",
                    height: "120px",
                    imageRendering: "pixelated",
                    marginBottom: "8px",
                }}
            />
            <h3
                style={{
                    margin: "8px 0",
                    fontSize: "1.1rem",
                    textTransform: "capitalize",
                    fontWeight: "600",
                }}
            >
                {name}
            </h3>
            <p
                style={{
                    fontSize: "0.85rem",
                    color: "#666",
                    margin: 0,
                }}
            >
                <strong>Tipos:</strong> {types.join(" · ")}
            </p>
        </div>
    );
}