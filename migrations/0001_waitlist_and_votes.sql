-- People who asked to be told when Lévrier opens.
CREATE TABLE subscribers (
  id INTEGER PRIMARY KEY,
  -- Trimmed and lower-cased by the Worker, so one person is one row.
  email TEXT NOT NULL UNIQUE,
  -- The language of the page the address was left on: "fr" or "en".
  locale TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
);

-- The tools a subscriber wants first: at most three rows per subscriber,
-- replaced as a whole when they vote again (see worker/api.ts).
CREATE TABLE votes (
  subscriber_id INTEGER NOT NULL REFERENCES subscribers (id) ON DELETE CASCADE,
  -- An id of src/data/tools.ts.
  tool TEXT NOT NULL,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now')),
  PRIMARY KEY (subscriber_id, tool)
) WITHOUT ROWID;

CREATE INDEX votes_by_tool ON votes (tool);
