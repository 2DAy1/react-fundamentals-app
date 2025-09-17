import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "../../common/Input";
import { Button } from "../../common/Button";
import { getCourseDuration } from "../../helpers";
import { CreateAuthor } from "./components/CreateAuthor/CreateAuthor";
import { AuthorItem } from "./components/AuthorItem/AuthorItem";
import {
  createCourseThunk,
  updateCourseThunk,
} from "../../store/thunks/coursesThunk";
import { createAuthorThunk } from "../../store/thunks/authorsThunk";
import styles from "./styles.module.css";

export const CourseForm = () => {
  const { courseId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authorsList = useSelector((state) => state.authors);
  const coursesList = useSelector((state) => state.courses);

  const isUpdateMode = !!courseId;
  const course = isUpdateMode
    ? coursesList.find((c) => c.id === courseId)
    : null;

  const [title, setTitle] = useState(course?.title || "");
  const [description, setDescription] = useState(course?.description || "");
  const [duration, setDuration] = useState(course?.duration?.toString() || "");
  const [courseAuthors, setCourseAuthors] = useState(course?.authors || []);
  const [allAuthors, setAllAuthors] = useState(authorsList);

  useEffect(() => {
    if (course) {
      setTitle(course.title);
      setDescription(course.description);
      setDuration(course.duration.toString());
      setCourseAuthors(course.authors);
    }
  }, [course]);

  useEffect(() => {
    setAllAuthors(authorsList);
  }, [authorsList]);

  const handleAddAuthor = (authorId) => {
    if (!courseAuthors.includes(authorId)) {
      setCourseAuthors([...courseAuthors, authorId]);
    }
  };

  const handleRemoveAuthor = (authorId) => {
    setCourseAuthors(courseAuthors.filter((id) => id !== authorId));
  };

  const handleCreateAuthor = async (authorData) => {
    try {
      const result = await dispatch(createAuthorThunk(authorData));
      if (result.payload) {
        handleAddAuthor(result.payload.id);
      }
    } catch (error) {
      console.error("Error creating author:", error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!title || !description || !duration || courseAuthors.length === 0) {
      return;
    }

    const courseData = {
      title,
      description,
      duration: parseInt(duration),
      authors: courseAuthors,
    };

    try {
      if (isUpdateMode) {
        await dispatch(updateCourseThunk(courseId, courseData));
      } else {
        await dispatch(createCourseThunk(courseData));
      }
      navigate("/courses");
    } catch (error) {
      console.error("Error saving course:", error);
    }
  };

  const handleCancel = () => {
    navigate("/courses");
  };

  return (
    <div className={styles.container}>
      <h2>{isUpdateMode ? "Update course" : "Create course"}</h2>

      <form onSubmit={handleSubmit}>
        <Input
          labelText="Title"
          placeholderText="Enter title"
          onChange={(e) => setTitle(e.target.value)}
          data-testid="titleInput"
        />

        <label>
          Description
          <textarea
            className={styles.description}
            data-testid="descriptionTextArea"
            onChange={(e) => setDescription(e.target.value)}
          />
        </label>

        <div className={styles.infoWrapper}>
          <div>
            <div className={styles.duration}>
              <Input
                labelText="Duration"
                placeholderText="Enter duration"
                onChange={(e) => setDuration(e.target.value)}
                data-testid="durationInput"
              />
              <p>
                {duration
                  ? getCourseDuration(parseInt(duration))
                  : "00:00 hour"}
              </p>
            </div>

            <h2>Authors</h2>
            <div>
              <CreateAuthor createAuthor={handleCreateAuthor} />
            </div>

            <div className={styles.authorsContainer}>
              <h3>Authors List</h3>
              {allAuthors.map((author) => (
                <AuthorItem
                  key={author.id}
                  author={author}
                  onAdd={() => handleAddAuthor(author.id)}
                  onRemove={() => handleRemoveAuthor(author.id)}
                  isInCourse={courseAuthors.includes(author.id)}
                  data-testid="addAuthor"
                />
              ))}
            </div>
          </div>

          <div className={styles.courseAuthorsContainer}>
            <h2>Course authors</h2>
            {courseAuthors.length > 0 ? (
              courseAuthors.map((authorId) => {
                const author = allAuthors.find((a) => a.id === authorId);
                return author ? (
                  <AuthorItem
                    key={authorId}
                    author={author}
                    onRemove={() => handleRemoveAuthor(authorId)}
                    isInCourse={true}
                    data-testid="authorItem"
                  />
                ) : null;
              })
            ) : (
              <p>List is empty</p>
            )}
          </div>

          <div>
            <button type="submit" data-testid="createCourseButton">
              {isUpdateMode ? "Update course" : "Create course"}
            </button>
            <Button buttonText="Cancel" handleClick={handleCancel} />
          </div>
        </div>
      </form>
    </div>
  );
};
