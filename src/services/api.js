const API_KEY = "ea6fd801f4msh206c57aea094787p16db27jsn043e00a7d006";


const API_URL =
  "https://imdb232.p.rapidapi.com/api/title/get-most-popular?limit=20&topMeterTitlesType=ALL";

const options = {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": "imdb232.p.rapidapi.com",
  },
};

export async function getPopularMovies() {
  try {
    const response = await fetch(API_URL, options);
    const data = await response.json();

    console.log("API DATA:", data);

    if (!response.ok) {
      return [];
    }

    const movies = data?.data?.topMeterTitles?.edges;

    if (movies) {
      return movies;
    }

    return [];
  } catch (error) {
    console.log(error);
    return [];
  }
}