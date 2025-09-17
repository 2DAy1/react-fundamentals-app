import React from "react";
import { Button } from "../../../../common/Button";
import styles from "./styles.module.css";

export const AuthorItem = ({ author, onAdd, onRemove, isInCourse }) => (
  <div className={styles.authorItem} data-testid="authorItem">
    <span>{author.name}</span>
    {isInCourse ? (
      <Button buttonText="Delete author" handleClick={onRemove} />
    ) : (
      <Button buttonText="Add author" handleClick={onAdd} />
    )}
  </div>
);
