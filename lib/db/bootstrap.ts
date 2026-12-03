// This file is a database initialization script. Its job is to make sure the PostgreSQL database has the required schema before the app starts using it.
// Read more in Readme.md

import { sql } from './drizzle';

async function main() {
  await sql.transaction([
    sql`CREATE EXTENSION IF NOT EXISTS vector`,
    sql`CREATE EXTENSION IF NOT EXISTS unaccent`,
    sql`
      CREATE TABLE IF NOT EXISTS authors (
        id text PRIMARY KEY,
        name text NOT NULL,
        average_rating numeric(3, 2),
        text_reviews_count integer,
        ratings_count integer
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS books (
        id serial PRIMARY KEY,
        isbn text UNIQUE,
        isbn13 text,
        title text NOT NULL,
        publication_year integer,
        publisher text,
        image_url text,
        description text,
        num_pages integer,
        language_code text,
        text_reviews_count integer,
        ratings_count integer,
        average_rating numeric(3, 2),
        series text[],
        popular_shelves json,
        created_at timestamp DEFAULT now() NOT NULL,
        metadata json,
        embedding vector(1536),
        title_tsv text NOT NULL,
        thumbhash text
      )
    `,
    sql`
      CREATE TABLE IF NOT EXISTS book_to_author (
        book_id integer NOT NULL REFERENCES books(id),
        author_id text NOT NULL REFERENCES authors(id),
        PRIMARY KEY (book_id, author_id)
      )
    `,
  ]);

  console.log('Database bootstrap complete');
}

main().catch((error) => {
  console.error('Error bootstrapping database:', error);
  process.exitCode = 1;
});