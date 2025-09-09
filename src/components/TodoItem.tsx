import React, { useEffect, useRef, useState } from "react";
import type { Todo } from "../types/todo";

interface Props {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
}

export const TodoItem: React.FC<Props> = ({
  todo,
  onToggle,
  onDelete,
  onEdit,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(todo.text);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEditing) inputRef.current?.focus();
  }, [isEditing]);

  const save = () => {
    if (draft.trim() && draft !== todo.text) onEdit(todo.id, draft);
    setIsEditing(false);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") save();
    else if (e.key === "Escape") {
      setDraft(todo.text);
      setIsEditing(false);
    }
  };

  return (
    <li className={`todo ${todo.completed ? "todo--done" : ""}`}>
      <label className="todo__check">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={() => onToggle(todo.id)}
          aria-label={todo.completed ? "Check as active" : "Check as done"}
        />
        <span className="todo__custom-checkbox" aria-hidden="true"></span>
      </label>

      {isEditing ? (
        <input
          ref={inputRef}
          className="todo__input"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={save}
          onKeyDown={handleKey}
          aria-label="Edit task text"
        />
      ) : (
        <span
          className="todo__text"
          onDoubleClick={() => setIsEditing(true)}
          title="Double click to edit"
        >
          {todo.text}
        </span>
      )}

      <div className="todo__action">
        {!isEditing && (
          <button
            className="todo__btn"
            onClick={() => setIsEditing(true)}
            title="Edit"
          >
            {" "}
            ✏️
          </button>
        )}
        <button
          className="todo__btn todo_btn--danger"
          onClick={() => onDelete(todo.id)}
          title="Delete"
        >
          {" "}
          🗑️
        </button>
      </div>
    </li>
  );
};
