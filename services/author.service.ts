import { authors } from "@/data/authors";
import type { Author } from "@/models/author";

export async function getAuthors(): Promise<Author[]> {
  return authors;
}

export async function getAuthorById(id: string): Promise<Author | null> {
  return authors.find((author) => author.id === id) ?? null;
}

export async function getAuthorBySlug(slug: string): Promise<Author | null> {
  return authors.find((author) => author.slug === slug) ?? null;
}
