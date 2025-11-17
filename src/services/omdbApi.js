export async function searchMovies(query = "Avengers", page = 1, type = "") {
  const apiKey = import.meta.env.VITE_OMDB_KEY;

  const url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${query}&page=${page}&type=${type}`;

  const res = await fetch(url);
  const data = await res.json();

  if (data.Response === "True") {
    return data;
  }

  return { Search: [], totalResults: 0 };
}
