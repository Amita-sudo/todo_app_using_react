import { useState } from "react";
import "./todo.css";
import { MdCheckCircle, MdDeleteForever } from "react-icons/md";

export const Todo = () => {
  const [inputValue, setInputValue] = useState("");
  const [task, setTask] = useState<string[]>([]);
  const [completed, setCompleted] = useState<number[]>([]);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    if (task.includes(inputValue)) {
      alert("Task already added");
      setInputValue("");
      return;
    }

    setTask((prev) => [...prev, inputValue]);
    setInputValue("");
  };

  const handleDelete = (index: number) => {
    setTask((prev) => prev.filter((_, i) => i !== index));
    setCompleted((prev) => prev.filter((i) => i !== index));
  };

  const toggleComplete = (index: number) => {
    setCompleted((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section className="todo-container">
      <header className="header">
        <h1>Todo List</h1>
      </header>

      <section className="form">
        <form onSubmit={handleFormSubmit}>
          <input
            type="text"
            className="todo-input"
            autoComplete="off"
            placeholder="Add a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
          <button type="submit" className="todo-btn">
            Add Task
          </button>
        </form>
      </section>

      <section className="myUnorderList">
        <ul>
          {task.map((item, index) => (
            <li key={index} className="todo-item">
              <span
                className={
                  completed.includes(index)
                    ? "checkList"
                    : "notCheckList"
                }
              >
                {item}
              </span>

              <div className="btn-group">
                <button
                  className="check-btn"
                  onClick={() => toggleComplete(index)}
                >
                  <MdCheckCircle />
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(index)}
                >
                  <MdDeleteForever />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </section>
  );
};
