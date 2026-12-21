"use client";

import Link from "next/link";
import type { LeaderboardEntry } from "@/lib/types";
import type { GameId } from "@/lib/games";
import { gameBasePath } from "@/lib/games";
import PlayerAvatar from "@/components/PlayerAvatar";
import styles from "./HallOfFame.module.css";

/**
 * Segunda sala para quien aún no llega al mínimo de partidas. Va aparte
 * del ranking porque un 100% con una sola victoria no es comparable con
 * el de un veterano.
 */
export default function ProvisionalPlayers({
  players,
  minGames,
  game,
}: {
  players: LeaderboardEntry[];
  minGames: number;
  game: GameId;
}) {
  if (!players || players.length === 0) return null;
  const base = gameBasePath(game);

  return (
    <section className={`${styles.ranking} ${game === "mus" ? styles.rankingMus : ""}`} aria-labelledby="aspirantes-title">
      <div className={styles.rankingHeader}>
        <div>
          <h3 id="aspirantes-title" className="font-display">Sala de los Aspirantes</h3>
          <p className="text-[11px] opacity-70 italic">Con menos de {minGames} partidas: aquí se entrena para la Sala de la Fama.</p>
        </div>
        <span>{players.length} {players.length === 1 ? "aspirante" : "aspirantes"}</span>
      </div>
      <ol className={styles.rankingList}>
        {players.map((p, index) => {
          const rate = Math.round(p.win_rate * 100);
          return (
            <li key={p.id}>
              <Link href={`${base}/jugadores/${p.id}`} className={styles.rankingRow}>
                <span className={styles.rank}>{String(index + 1).padStart(2, "0")}</span>
                <PlayerAvatar name={p.name} color={p.color} photo={p.photo} size={36} />
                <div className={styles.rankingPlayer}>
                  <p className="font-display font-semibold truncate">{p.name}</p>
                  <p className={styles.record}>
                    {p.wins} {p.wins === 1 ? "victoria" : "victorias"} · {p.games_played}{" "}
                    {p.games_played === 1 ? "partida" : "partidas"} · le faltan {minGames - p.games_played}
                  </p>
                </div>
                <div className={styles.rankingRate}>
                  <strong className="font-display">{rate}%</strong>
                  <div className={styles.bar} aria-hidden="true"><span style={{ width: `${Math.min(100, Math.max(0, rate))}%`, backgroundColor: p.color }} /></div>
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
