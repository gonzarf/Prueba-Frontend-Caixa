import type { Character } from "../types/character";
import type { Filter } from "../types/filter";
import type { LocationResponse } from "../types/locationResponse";

export interface ApiResponse {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
}

export interface PaginatedResponse<T> {
  info: ApiResponse;
  results: T[];
}

export const BASE_URL = "https://rickandmortyapi.com/api/character"

function buildQuery(filters?: Filter): string {
  if (!filters) return "";

  const params = new URLSearchParams();

  if (filters.name) params.append("name", filters.name);
  if (filters.species) params.append("species", filters.species);
  if (filters.location) params.append("location", filters.location);

  return  params.toString()
}

export async function getCharacters(
  url: string | undefined,
  filters?: Filter
): Promise<PaginatedResponse<Character>> {
  const baseUrl = url ?? BASE_URL;
  const query = buildQuery(filters);

  let finalUrl = baseUrl;

  if (query) {
    finalUrl += baseUrl.includes("?") ? `&${query}` : `?${query}`;
  }

  console.log("FINAL URL:", finalUrl);

  const response = await fetch(finalUrl);

  if (!response.ok) {
    throw new Error("No se han encontrado personajes");
  }

  return response.json();
}


export async function getCharacterById(id: string | undefined):Promise<Character> {
    const response = await fetch(`${BASE_URL}/${id}`);
    if(!response.ok){
        throw new Error("No se han encontrado personajes");
    }

    const data: Character = await response.json();

    return data;
}

export async function getLocation(url: string): Promise<LocationResponse> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Error al cargar la localización");
  }
  return response.json();
}

export async function getResidentNames(
  urls: string[]
): Promise<string[]> {
  if (urls.length === 0) return [];

  const ids = urls
    .map((url) => url.split("/").pop())
    .join(",");

  const response = await fetch(
    `https://rickandmortyapi.com/api/character/${ids}`
  );

  const data: Character[] = await response.json();

  return data.map((c) => c.name);
}

const FAVORITES_KEY = "favorites";

function getStoredIds(): number[] {
  const storage = localStorage.getItem(FAVORITES_KEY);
  return storage ? JSON.parse(storage) : [];
}

function saveIds(ids: number[]) {
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
}

export function isFavorite(id: number): boolean {
  return getStoredIds().includes(id);
}

export function toggleFavorite(id: number): void {
  const ids = getStoredIds();
  const updated = ids.includes(id)
    ? ids.filter((storedId) => storedId !== id)
    : [...ids, id];

  saveIds(updated);
}

export function getFavoriteIds(): number[] {
  return getStoredIds();
}


