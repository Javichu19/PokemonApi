import Head from "next/head";
import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import styles from "@/styles/Home.module.css";
import { useState, useEffect } from "react";
import PokemonCard from "@/components/PokemonCard";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [nextUrl, setNextUrl] = useState(null);
  const [prevUrl, setPrevUrl] = useState(null);
  const [total, setTotal] = useState(0);
  const [currentOffset, setCurrentOffset] = useState(0);

  useEffect(() => {
    fetchPokemons(`https://pokeapi.co/api/v2/pokemon?limit=20&offset=0`);
  }, []);

  async function fetchPokemons(url) {
    setLoading(true);
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("Error en la API");
      const data = await res.json();

      const pokemonList = await Promise.all(
        data.results.map(async (poke) => {
          const detailRes = await fetch(poke.url);
          const detail = await detailRes.json();
          return {
            name: detail.name,
            image: detail.sprites.front_default || "/placeholder.png",
            types: detail.types.map((t) => t.type.name),
          };
        })
      );

      setPokemons(pokemonList);
      setNextUrl(data.next);
      setPrevUrl(data.previous);
      setTotal(data.count);
      setCurrentOffset(data.results[0] ? parseInt(data.results[0].url.split('/')[6].replace('/', '')) : 0);
      setLoading(false);
    } catch (error) {
      console.error("Error:", error);
      setLoading(false);
    }
  }

  const handleNext = () => {
    if (nextUrl) fetchPokemons(nextUrl);
  };

  const handlePrev = () => {
    if (prevUrl) fetchPokemons(prevUrl);
  };

  const totalPages = Math.ceil(total / 20);

  return (
    <>
      <Head>
        <title>Pokédex - PokeAPI (1328 Pokémon)</title>
        <meta name="description" content="Todos los Pokémon con paginación" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className={`${styles.page} ${geistSans.variable} ${geistMono.variable}`}>
        <main className={styles.main}>
          <Image
            className={styles.logo}
            src="/next.svg"
            alt="Next.js logo"
            width={100}
            height={20}
            priority
          />

          <div className={styles.intro}>
            <h1>Pokédex con PokeAPI (Todos los {total} Pokémon)</h1>

            {loading ? (
              <p style={{ textAlign: "center", margin: "2rem 0" }}>
                Cargando Pokémon...
              </p>
            ) : (
              <>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "1.5rem",
                    marginTop: "2rem",
                    width: "100%",
                  }}
                >
                  {pokemons.map((pokemon) => (
                    <PokemonCard
                      key={pokemon.name}
                      name={pokemon.name}
                      image={pokemon.image}
                      types={pokemon.types}
                    />
                  ))}
                </div>

                {/* Controles de paginación */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    marginTop: "2rem",
                    gap: "1rem",
                  }}
                >
                  <button
                    onClick={handlePrev}
                    disabled={!prevUrl}
                    style={{
                      padding: "0.5rem 1rem",
                      backgroundColor: prevUrl ? "#0070f3" : "#ccc",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: prevUrl ? "pointer" : "not-allowed",
                    }}
                  >
                    ← Anterior
                  </button>

                  <span>
                    Página {Math.floor(currentOffset / 20) + 1} de {totalPages} ({currentOffset + 1}-{Math.min(currentOffset + 20, total)} de {total})
                  </span>

                  <button
                    onClick={handleNext}
                    disabled={!nextUrl}
                    style={{
                      padding: "0.5rem 1rem",
                      backgroundColor: nextUrl ? "#0070f3" : "#ccc",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: nextUrl ? "pointer" : "not-allowed",
                    }}
                  >
                    Siguiente →
                  </button>
                </div>
              </>
            )}
          </div>

          <div className={styles.ctas}>
            <a
              className={styles.primary}
              href="https://pokeapi.co"
              target="_blank"
              rel="noopener noreferrer"
            >
              PokeAPI
            </a>
            <a
              className={styles.secondary}
              href="https://nextjs.org/docs"
              target="_blank"
              rel="noopener noreferrer"
            >
              Next.js Docs
            </a>
          </div>
        </main>
      </div>
    </>
  );
}