// src/components/PokemonCard.js
export default function PokemonCard({ name, image, types }) {
    return (
        <div style={{
                border: "2px solid #ddd",
                borderRadius: "12px",
                padding: "16px",
                margin: "12px",
                width: "180px",
                textAlign: "center",
                backgroundColor: "#f9f9f9",
                boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            }}
        >
            <img
                src={image}
                alt={name}
                style={{ width: "120px", height: "120px", imageRendering: "pixelated" }}
            />
            <h3 style={{ textTransform: "capitalize", margin: "10px 0 5px" }}>
                {name}
            </h3>
            <p style={{ fontSize: "0.9rem", color: "#555" }}>
                <strong>Tipos:</strong> {types.join(", ")}
            </p>
        </div>
    );
}