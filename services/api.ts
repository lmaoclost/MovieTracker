const BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = process.env.EXPO_PUBLIC_OMDB_API_KEY;

export async function api(searchParam: string, options?: RequestInit) {
  const paramType = searchParam.startsWith('tt') ? 'i' : 't';

  const url = `${BASE_URL}?apikey=${API_KEY}&${paramType}=${encodeURIComponent(searchParam)}`;
  console.log(url)
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }

  return response.json();
}
