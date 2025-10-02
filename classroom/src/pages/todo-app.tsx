import { useState } from "react";
import { FaPencilAlt, FaTrashAlt } from "react-icons/fa";
import type { FormEvent } from "react";

export function TodoApp() {
  const [task, setTask] = useState("");
  const [editingTask, setEditingTask] = useState<number | null>(null);
  const [editingText, setEditingText] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, task: "Complete the project documentation", isCompleted: false, isDeleted: false },
    { id: 2, task: "Review pull requests", isCompleted: false, isDeleted: false },
  ]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (task.trim() !== "") {
      setTasks((prev) => [
        ...prev,
        { id: prev.length + 1, task, isCompleted: false, isDeleted: false },
      ]);
      setTask("");
    }
  };

  const handleComplete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isCompleted: !t.isCompleted } : t))
    );
  };

  const handleDelete = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, isDeleted: true } : t))
    );
  };

  const handleSaveEdit = (id: number) => {
    if (editingText.trim() !== "") {
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? { ...t, task: editingText } : t))
      );
    }
    setEditingTask(null);
    setEditingText("");
  };

  return (
    <div className="w-full mx-auto p-6">
      <form className="flex gap-2 mb-8" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Add a new task ..."
          className="flex-1 px-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
          value={task}
          onChange={(event) => setTask(event.target.value)}
        />
        <button
          type="submit"
          className="px-6 py-2 cursor-pointer bg-blue-600 text-white rounded-lg hover:bg-blue-800"
        >
          Add
        </button>

        
      </form>

      <div className="space-y-3">
        {tasks
          .filter((t) => !t.isDeleted)
          .map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between p-4 bg-white rounded-lg"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={t.isCompleted}
                  className="w-5 h-5 rounded border-gray-300 text-blue-300 focus:ring-blue-600"
                  onChange={() => handleComplete(t.id)}
                />
              </div>

              {editingTask === t.id ? (
                <input
                  type="text"
                  value={editingText}
                  onChange={(e) => setEditingText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") handleSaveEdit(t.id);
                  }}
                  onBlur={() => handleSaveEdit(t.id)}
                  autoFocus
                  className="border px-2 py-1 rounded"
                />
              ) : (
                <span
                  className={`${t.isCompleted ? "text-gray-700 line-through" : ""}`}
                >
                  {t.task}
                </span>
              )}

              <div className="flex items-center gap-2">
                <button
                  className="cursor-pointer p-2 text-gray-500 hover:text-blue-500 focus:outline-none"
                  onClick={() => {
                    setEditingTask(t.id);
                    setEditingText(t.task);
                  }}
                >
                  <FaPencilAlt />
                </button>
                <button
                  className="cursor-pointer p-2 text-gray-500 hover:text-red-600 focus:outline-none"
                  onClick={() => handleDelete(t.id)}
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}
      </div>
    </div>
  );
}
