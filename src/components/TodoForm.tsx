import React, { useRef, useState } from "react";

interface Props {
  onAdd: (text: string) => void;
}

export const TodoForm: React.FC<Props> = ({ onAdd }) => {
  const [text, setText] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(text);
    setText("");
    inputRef.current?.focus();
  };

  return (
    <form className="todo-form" onSubmit={submit} aria-label="Add new text">
      <input
        ref={inputRef}
        className="todo-form__input"
        type="text"
        placeholder="What do you have to do?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        aria-label="Text task"
      />
      <button className="todo-form__btb" type="submit">
        Add
      </button>
    </form>
  );
};
