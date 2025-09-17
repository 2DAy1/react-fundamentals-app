const API_BASE_URL = "http://localhost:4000";

const getAuthHeaders = () => {
  const token = localStorage.getItem("token");
  return {
    "Content-Type": "application/json",
    ...(token && { Authorization: token }),
  };
};

export const createUser = async (data) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const login = async (data) => {
  const response = await fetch(`${API_BASE_URL}/login`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const getCourses = async () => {
  const response = await fetch(`${API_BASE_URL}/courses/all`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const getAuthors = async () => {
  const response = await fetch(`${API_BASE_URL}/authors/all`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const getCurrentUser = async () => {
  const response = await fetch(`${API_BASE_URL}/users/me`, {
    method: "GET",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const updateCourseService = async (courseId, data) => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
    method: "PUT",
    body: JSON.stringify(data),
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const logout = async () => {
  const response = await fetch(`${API_BASE_URL}/logout`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const deleteCourseService = async (courseId) => {
  const response = await fetch(`${API_BASE_URL}/courses/${courseId}`, {
    method: "DELETE",
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const createCourse = async (data) => {
  const response = await fetch(`${API_BASE_URL}/courses/add`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};

export const createAuthor = async (data) => {
  const response = await fetch(`${API_BASE_URL}/authors/add`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: getAuthHeaders(),
  });

  if (!response.ok) {
    throw new Error("Network Error");
  }

  return await response.json();
};
