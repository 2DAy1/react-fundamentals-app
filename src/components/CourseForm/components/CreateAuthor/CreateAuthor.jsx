import React, { useState } from "react";
import { Input } from "../../../../common/Input";
import { Button } from "../../../../common/Button";
import styles from "./styles.module.css";

export const CreateAuthor = ({ createAuthor }) => {
  const [authorName, setAuthorName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authorName.trim()) {
      createAuthor({ name: authorName.trim() });
      setAuthorName("");
    }
  };

  return (
    <div className={styles.newAuthorContainer}>
      <h2>Author Name</h2>
      <form onSubmit={handleSubmit}>
        <Input
          labelText="Author name"
          placeholderText="Enter author name"
          value={authorName}
          onChange={(e) => setAuthorName(e.target.value)}
          data-testid="createAuthorInput"
        />
        <Button
          buttonText="Create author"
          handleClick={handleSubmit}
          data-testid="createAuthorButton"
        />
      </form>
    </div>
  );
};
