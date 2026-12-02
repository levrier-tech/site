// The part of the D1 API that worker/store.ts uses, on top of the SQLite
// built into Node: the tests run the real SQL against the real schema.
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";

const MIGRATIONS = join(import.meta.dirname, "../../migrations");

class Statement {
  constructor(
    private readonly db: DatabaseSync,
    private readonly sql: string,
    private readonly values: SQLInputValue[] = [],
  ) {}

  bind(...values: SQLInputValue[]): Statement {
    return new Statement(this.db, this.sql, values);
  }

  first<T>(): Promise<T | null> {
    const row = this.db.prepare(this.sql).get(...this.values);
    return Promise.resolve((row as T | undefined) ?? null);
  }

  all<T>(): Promise<{ results: T[] }> {
    const rows = this.db.prepare(this.sql).all(...this.values);
    return Promise.resolve({ results: rows as T[] });
  }

  runNow(): void {
    this.db.prepare(this.sql).run(...this.values);
  }
}

/** An empty database with every migration applied. */
export function sqliteD1(): D1Database {
  const db = new DatabaseSync(":memory:");
  db.exec("PRAGMA foreign_keys = ON");
  for (const file of readdirSync(MIGRATIONS).toSorted()) {
    db.exec(readFileSync(join(MIGRATIONS, file), "utf8"));
  }
  const d1 = {
    prepare: (sql: string) => new Statement(db, sql),
    // D1 runs a batch as one transaction.
    batch(statements: Statement[]) {
      db.exec("BEGIN");
      try {
        for (const statement of statements) statement.runNow();
        db.exec("COMMIT");
      } catch (error) {
        db.exec("ROLLBACK");
        return Promise.reject(error);
      }
      return Promise.resolve([]);
    },
  };
  return d1 as unknown as D1Database;
}
