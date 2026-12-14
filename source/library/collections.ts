import { getCollection, type CollectionKey } from "astro:content";

export const data = async <T,>(cs: CollectionKey) =>
  (await getCollection(cs)).map((c) => ({ ...(c.data as T), id: c.id }));

export const dataMap = async <T,>(cs: CollectionKey) =>
  new Map((await getCollection(cs)).map((c) => [c.id, c.data as T]));
