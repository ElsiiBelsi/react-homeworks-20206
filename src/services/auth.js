const BASE_URL =
  "https://academyofdigitalindustriesbackend.onrender.com/api/v1/auth";

const TOKEN_KEY = "token";
const USER_KEY = "user";

function getErrorMessage(data, fallback) {
  return data?.message || data?.msg || data?.error || fallback;
}

function saveAuthData(data, formUser) {
  const token =
    data?.token ||
    data?.accessToken ||
    data?.data?.token ||
    data?.data?.accessToken;

  const userName = data?.userName || formUser.userName;
  const email = data?.email || formUser.email || "";

  const currentUser = {
    userName: userName,
    name: userName,
    email: email,
  };

  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  }

  localStorage.setItem(USER_KEY, JSON.stringify(currentUser));

  return {
    user: currentUser,
    token: token,
  };
}

export const registerUser = async (user) => {
  if (!user.userName || !user.email || !user.password) {
    return {
      success: false,
      message: "Please fill all fields",
    };
  }

  try {
    const response = await fetch(`${BASE_URL}/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: user.userName,
        email: user.email,
        password: user.password,
      }),
    });

    const data = await response.json();

    console.log("REGISTER RESPONSE:", data);

    if (!response.ok || data.success === false) {
      return {
        success: false,
        message: getErrorMessage(data, "Registration failed"),
      };
    }

    const savedData = saveAuthData(data, user);

    return {
      success: true,
      message: "Registration successful",
      user: savedData.user,
      token: savedData.token,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const loginUser = async (user) => {
  if (!user.userName || !user.password) {
    return {
      success: false,
      message: "Please fill all fields",
    };
  }

  try {
    const response = await fetch(`${BASE_URL}/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userName: user.userName,
        password: user.password,
      }),
    });

    const data = await response.json();

    console.log("LOGIN RESPONSE:", data);

    if (!response.ok || data.success === false) {
      return {
        success: false,
        message: getErrorMessage(data, "Invalid credentials"),
      };
    }

    const savedData = saveAuthData(data, user);

    return {
      success: true,
      user: savedData.user,
      token: savedData.token,
    };
  } catch (error) {
    console.log(error);

    return {
      success: false,
      message: "Something went wrong",
    };
  }
};

export const getCurrentUser = () => {
  const token = localStorage.getItem(TOKEN_KEY);
  const user = localStorage.getItem(USER_KEY);

  if (token && user) {
    return JSON.parse(user);
  }

  return null;
};

export const logoutUser = () => {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_KEY);
};

export const getFavoriteMovies = () => {
  const user = getCurrentUser();

  if (!user) {
    return [];
  }

  const userKey = user.userName || user.email || user.name;
  const favorites = localStorage.getItem(`favorites_${userKey}`);

  if (favorites) {
    return JSON.parse(favorites);
  }

  return [];
};

export const addFavoriteMovie = (movie) => {
  const user = getCurrentUser();

  if (!user) {
    return {
      success: false,
      message: "Please sign in first",
    };
  }

  const userKey = user.userName || user.email || user.name;
  const favorites = getFavoriteMovies();

  const exists = favorites.find((item) => item.node.id === movie.id);

  if (exists) {
    return {
      success: false,
      message: "Movie is already in favorites",
    };
  }

  favorites.push({ node: movie });

  localStorage.setItem(`favorites_${userKey}`, JSON.stringify(favorites));

  return {
    success: true,
    message: "Movie added to favorites",
  };
};

export const removeFavoriteMovie = (id) => {
  const user = getCurrentUser();

  if (!user) {
    return [];
  }

  const userKey = user.userName || user.email || user.name;
  const favorites = getFavoriteMovies();

  const filteredMovies = favorites.filter((item) => item.node.id !== id);

  localStorage.setItem(`favorites_${userKey}`, JSON.stringify(filteredMovies));

  return filteredMovies;
};