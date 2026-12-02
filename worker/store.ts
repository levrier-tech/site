// Where the waiting list and the votes are kept: the D1 database described by
// migrations/. The API talks to this interface, so its rules can be tested
// without a database, and the SQL below against a real SQLite.

import type { Locale } from "../src/data/tools";

export interface Store {
  /** Adds the address to the waiting list, or finds it there. Returns its id. */
  saveSubscriber(email: string, locale: Locale): Promise<number>;
  /** Makes `tools` the whole ballot of this subscriber. */
  replaceVotes(subscriberId: number, tools: string[]): Promise<void>;
  /** Votes per tool id, for the tools that have at least one. */
  countVotes(): Promise<Record<string, number>>;
}

export function d1Store(db: D1Database): Store {
  return {
    async saveSubscriber(email, locale) {
      // The update is what makes RETURNING answer for an address already
      // there; it also keeps the language the person last used.
      const row = await db
        .prepare(
          `INSERT INTO subscribers (email, locale) VALUES (?1, ?2)
           ON CONFLICT (email) DO UPDATE SET locale = excluded.locale
           RETURNING id`,
        )
        .bind(email, locale)
        .first<{ id: number }>();
      if (!row) throw new Error("The subscriber was not saved.");
      return row.id;
    },

    async replaceVotes(subscriberId, tools) {
      // One batch is one transaction: a ballot is never half replaced.
      await db.batch([
        db
          .prepare("DELETE FROM votes WHERE subscriber_id = ?1")
          .bind(subscriberId),
        ...tools.map((tool) =>
          db
            .prepare("INSERT INTO votes (subscriber_id, tool) VALUES (?1, ?2)")
            .bind(subscriberId, tool),
        ),
      ]);
    },

    async countVotes() {
      const { results } = await db
        .prepare("SELECT tool, COUNT(*) AS n FROM votes GROUP BY tool")
        .all<{ tool: string; n: number }>();
      return Object.fromEntries(results.map((row) => [row.tool, row.n]));
    },
  };
}
