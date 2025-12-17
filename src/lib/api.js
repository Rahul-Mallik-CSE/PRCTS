/** @format */

const API_URL = "https://jsonplaceholder.typicode.com/posts";

export const fetchposts = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching posts:", error);
    throw error;
  }
};

export const createpost = async (post) => {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(post),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (error) {
    console.error("Error creating post:", error);
    throw error;
  }
};

export const updatepost = async (id, updatepost) => {
  try {
    const response = await fetch("`${API_URL}/${id}`", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatepost),
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (error) {
    console.error("Error updating post:", error);
    throw error;
  }
};
export const deletepost = async (id) => {
  try {
    const response = await fetch("`${API_URL}/${id}`", {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error("Network response was not ok");
    }
  } catch (error) {
    console.error("Error deleting post:", error);
    throw error;
  }
};
