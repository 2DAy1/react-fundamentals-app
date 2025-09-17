import {
  getCourses,
  createCourse,
  updateCourseService,
  deleteCourseService,
} from "../../services";
import {
  setCourses,
  saveCourse,
  deleteCourse,
  updateCourse,
} from "../slices/coursesSlice";

export const getCoursesThunk = () => {
  return async (dispatch) => {
    try {
      const courses = await getCourses();
      dispatch(setCourses(courses.result));
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };
};

export const createCourseThunk = (courseData) => {
  return async (dispatch) => {
    try {
      const newCourse = await createCourse(courseData);
      dispatch(saveCourse(newCourse.result));
    } catch (error) {
      console.error("Error creating course:", error);
    }
  };
};

export const updateCourseThunk = (courseId, courseData) => {
  return async (dispatch) => {
    try {
      const updatedCourse = await updateCourseService(courseId, courseData);
      dispatch(updateCourse(updatedCourse.result));
    } catch (error) {
      console.error("Error updating course:", error);
    }
  };
};

export const deleteCourseThunk = (courseId) => {
  return async (dispatch) => {
    try {
      await deleteCourseService(courseId);
      dispatch(deleteCourse(courseId));
    } catch (error) {
      console.error("Error deleting course:", error);
    }
  };
};
