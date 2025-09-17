import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import styles from "./styles.module.css";
import { Button } from "../../common/Button";
import { CourseCard } from "./components/CourseCard/CourseCard";

export const Courses = () => {
  const coursesList = useSelector((state) => state.courses);
  const authorsList = useSelector((state) => state.authors);
  const { role } = useSelector((state) => state.user);

  const handleAddCourseClick = () => {
    if (role === "ADMIN") {
      // Navigation will be handled by Link
    } else {
      alert(
        "You don't have permissions to create a course. Please log in as ADMIN"
      );
    }
  };

  if (!coursesList || coursesList.length === 0) {
    return (
      <div data-testid="emptyContainer" className={styles.emptyContainer}>
        <p>Your List Is Empty</p>
        {role === "ADMIN" ? (
          <Link to="/courses/add">
            <Button buttonText="Add new course" data-testid="addCourse" />
          </Link>
        ) : (
          <Button
            buttonText="Add new course"
            data-testid="addCourse"
            handleClick={handleAddCourseClick}
          />
        )}
      </div>
    );
  }

  return (
    <>
      <div className={styles.panel}>
        {role === "ADMIN" ? (
          <Link to="/courses/add">
            <Button buttonText="Add new course" />
          </Link>
        ) : (
          <Button
            buttonText="Add new course"
            handleClick={handleAddCourseClick}
          />
        )}
      </div>
      {coursesList.map((course) => (
        <CourseCard key={course.id} course={course} authorsList={authorsList} />
      ))}
    </>
  );
};
