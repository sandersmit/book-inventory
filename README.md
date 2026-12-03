# Next.js Book Inventory

Demo: https://next-books-search.vercel.app

This is a book inventory app built with Next.js, Drizzle, and PostgreSQL. The database contains over 2,000,000 books from Goodreads. [Full dataset here](https://mengtingwan.github.io/data/goodreads.html).

## Database Setup

This is currently using a Postgres extension called `unaccent` to remove accents from the book titles. This also uses the pgvector extension to use Postgres as a vector store. To install these extensions, run the following command on your database:

Copy `.env.example` to `.env` (or `.env.local`) and fill in your `POSTGRES_URL` connection string before running any DB scripts.

```sql
CREATE EXTENSION IF NOT EXISTS unaccent;
CREATE EXTENSION IF NOT EXISTS vector;
```

## Deploy on Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/templates/next.js/next-book-inventory)


## Bootstrap.ts
This file is a database initialization script. Its job is to make sure the PostgreSQL database has the required schema before the app starts using it.

What it does
Runs a single SQL transaction with:
CREATE EXTENSION IF NOT EXISTS vector
CREATE EXTENSION IF NOT EXISTS unaccent
Creates tables if they do not already exist:
authors
books
book_to_author
Tables created
authors
Stores author ID, name, and rating/review counts
books
Stores the book metadata: title, ISBN, publication info, description, stats, image URL, JSON metadata, vector embedding, and a search text field
book_to_author
Links books to authors with a composite primary key
Why it exists
This is effectively the app’s bootstrap/initial setup step. It ensures the database is ready for:

seeding book data
searching by title
AI/vector-based matching
author-book relationships
Runtime behavior
It executes immediately when the script is run.
If a database error happens, it logs the error and exits with a non-zero status.
On success, it logs:
“Database bootstrap complete”
In short, bootstrap.ts prepares the database schema so the rest of the app can safely query and seed data.

## Schema.ts
This file defines the database schema for the app using Drizzle ORM. In practice, it tells Postgres what tables exist, what columns they have, and how they relate to each other.

1) Core tables
authors
Stores author records like id, name, and aggregate stats such as ratings and review counts.
books
Stores the main book data: title, ISBN, publication year, publisher, description, page count, language, image URL, metadata, and rating stats.
Includes fields for search and AI features:
embedding: vector column for semantic search
title_tsv: full-text search column
thumbhash: image hashing for lightweight image previews
book_to_author
Join table connecting many books to many authors.
2) Relationships
The file also defines Drizzle relations:

booksRelations connects each book to its associated join rows.
authorsRelations does the same for authors.
bookToAuthorRelations defines the actual many-to-one relations between a join row and its book or author.
This is how the app models the many-to-many relationship between books and authors.

3) Indexes for performance
The books table declares several indexes for common filters and search patterns:

title_tsv search using a GIN index
publication year
average rating
language code
page count
created date
ISBN
a composite index covering id, title, image_url, and thumbhash
These help speed up filtering, searching, and listing pages.

4) Type exports
The file exports types such as:

SelectBook
Book
SelectAuthor
Author
These are derived from the schema and help the TypeScript app know the shape of records returned from the DB without duplicating model definitions.

5) Purpose overall
This file is the central source of truth for the app’s database model. It defines:

table structure
constraints and indexes
relationships
TypeScript types for the rest of the app
So the rest of the codebase can query and work with books/authors in a typed, consistent way.


