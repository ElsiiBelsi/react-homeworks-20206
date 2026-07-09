const API_KEY = "ea6fd801f4msh206c57aea094787p16db27jsn043e00a7d006";



const API_HOST = "moviesdatabase.p.rapidapi.com";

const API_URLS = [
  "https://moviesdatabase.p.rapidapi.com/titles?list=top_rated_english_250&limit=20&info=base_info",
  "https://moviesdatabase.p.rapidapi.com/titles?list=top_rated_250&limit=20&info=base_info",
  "https://moviesdatabase.p.rapidapi.com/titles?limit=20&titleType=movie&info=base_info",
];

const options = {
  method: "GET",
  headers: {
    "Content-Type": "application/json",
    "X-RapidAPI-Key": API_KEY,
    "X-RapidAPI-Host": API_HOST,
  },
};

function formatMovies(results) {
  const movies = results.map((movie) => {
    return {
      node: {
        id: movie.id,

        titleText: {
          text: movie.titleText?.text || "Unknown title",
        },

        originalTitleText: {
          text:
            movie.originalTitleText?.text ||
            movie.titleText?.text ||
            "Unknown title",
        },

        releaseYear: {
          year: movie.releaseYear?.year || "Unknown",
        },

        primaryImage: {
          url: movie.primaryImage?.url || "",
        },
      },
    };
  });

  const moviesWithImages = movies.filter((movie) => {
    return movie.node.primaryImage.url;
  });

  if (moviesWithImages.length > 0) {
    return moviesWithImages;
  }

  return movies;
}

export const getPopularMovies = async () => {
  try {
    for (let i = 0; i < API_URLS.length; i++) {
      const response = await fetch(API_URLS[i], options);
      const data = await response.json();

      console.log("MOVIES RESPONSE:", data);

      if (response.ok && data.results && data.results.length > 0) {
        return formatMovies(data.results);
      }
    }

    return [];
  } catch (error) {
    console.log(error);
    return [];
  }
};