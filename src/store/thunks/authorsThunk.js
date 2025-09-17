import { getAuthors, createAuthor } from "../../services";
import { setAuthors, saveAuthor } from "../slices/authorsSlice";

export const getAuthorsThunk = () => {
  return async (dispatch) => {
    try {
      const authors = await getAuthors();
      dispatch(setAuthors(authors.result));
    } catch (error) {
      console.error("Error fetching authors:", error);
    }
  };
};

export const createAuthorThunk = (authorData) => {
  return async (dispatch) => {
    try {
      const newAuthor = await createAuthor(authorData);
      dispatch(saveAuthor(newAuthor.result));
      return { payload: newAuthor.result };
    } catch (error) {
      console.error("Error creating author:", error);
      throw error;
    }
  };
};
