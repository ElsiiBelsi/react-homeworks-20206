const USERS_KEY = "users";
const CURRENT_USER_KEY = "currentUser";

export const getUsers = () => {
  const users = localStorage.getItem(USERS_KEY);

  if (users) {
    return JSON.parse(users);
  }

  return [];
};

export const registerUser = (user) => {
  const users = getUsers();

  if (!user.name || !user.email || !user.password) {
    return {
      success: false,
      message: "Please fill all fields",
    };
  }

  if (user.password.length < 6) {
    return {
      success: false,
      message: "Password must be at least 6 characters",
    };
  }

  const foundUser = users.find((item) => item.email === user.email);

  if (foundUser) {
    return {
      success: false,
      message: "User already exists",
    };
  }

  const newUser = {
    id: Date.now(),
    name: user.name,
    email: user.email,
    password: user.password,
  };

  users.push(newUser);
  localStorage.setItem(USERS_KEY, JSON.stringify(users));

  return {
    success: true,
    message: "Registration successful",
  };
};

export const loginUser = (user) => {
  const users = getUsers();

  const foundUser = users.find(
    (item) => item.email === user.email && item.password === user.password
  );

  if (!foundUser) {
    return {
      success: false,
      message: "Email or password is incorrect",
    };
  }

  localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));

  return {
    success: true,
    user: foundUser,
  };
};

export const getCurrentUser = () => {
  const user = localStorage.getItem(CURRENT_USER_KEY);

  if (user) {
    return JSON.parse(user);
  }

  return null;
};

export const logoutUser = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};

export const getFavoriteMovies = () => {
  const user = getCurrentUser();

  if (!user) {
    return [];
  }

  const favorites = localStorage.getItem(`favorites_${user.id}`);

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

  const favorites = getFavoriteMovies();

  const exists = favorites.find((item) => item.node.id === movie.id);

  if (exists) {
    return {
      success: false,
      message: "Movie is already in favorites",
    };
  }

  favorites.push({ node: movie });

  localStorage.setItem(`favorites_${user.id}`, JSON.stringify(favorites));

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

  const favorites = getFavoriteMovies();

  const filteredMovies = favorites.filter((item) => item.node.id !== id);

  localStorage.setItem(`favorites_${user.id}`, JSON.stringify(filteredMovies));

  return filteredMovies;
};