import React from "react";

interface Props {
  total: number;
  remaining: number;
  onClearCompleted: () => void;
}

export const StatsBar: React.FC<Props> = ({
  total,
  remaining,
  onClearCompleted,
}) => {
  const completed = total - remaining;

  return (
    <div className="stats">
      <span className="stats__count">
        {remaining} remaining {completed} completed {total} total
      </span>
      <button
        className="stats__clear"
        onClick={onClearCompleted}
        disabled={completed === 0}
        title="Delete all completed task"
      >
        Delete completed task
      </button>
    </div>
  );
};
