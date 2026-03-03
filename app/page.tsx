"use client";

import { useState } from "react";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Design the grid system", completed: true },
    { id: 2, text: "Choose primary colors", completed: false },
    { id: 3, text: "Remove all unnecessary ornament", completed: false },
  ]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "done">("all");

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input.trim(), completed: false }]);
    setInput("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const filtered = tasks.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "done") return t.completed;
    return true;
  });

  const doneCount = tasks.filter((t) => t.completed).length;

  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#FFFFFF", display: "flex" }}>
      {/* Left sidebar — black accent bar */}
      <div style={{ width: "12px", backgroundColor: "#111111", flexShrink: 0 }} />

      {/* Yellow top stripe + content */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        {/* Header */}
        <header
          style={{
            backgroundColor: "#111111",
            padding: "32px 48px",
            display: "flex",
            alignItems: "flex-end",
            gap: "24px",
          }}
        >
          {/* Red square accent */}
          <div style={{ width: "48px", height: "48px", backgroundColor: "#E63329", flexShrink: 0 }} />
          <div>
            <h1
              style={{
                color: "#FFFFFF",
                fontSize: "36px",
                fontWeight: "900",
                letterSpacing: "-1px",
                textTransform: "uppercase",
                lineHeight: 1,
              }}
            >
              AUFGABEN
            </h1>
            <p style={{ color: "#888888", fontSize: "12px", letterSpacing: "4px", marginTop: "4px" }}>
              TASK LIST — BAUHAUS 1919
            </p>
          </div>

          {/* Stats */}
          <div style={{ marginLeft: "auto", textAlign: "right" }}>
            <div style={{ color: "#F5C842", fontSize: "48px", fontWeight: "900", lineHeight: 1 }}>
              {doneCount}/{tasks.length}
            </div>
            <div style={{ color: "#888888", fontSize: "11px", letterSpacing: "3px" }}>COMPLETED</div>
          </div>
        </header>

        {/* Yellow progress bar */}
        <div style={{ height: "8px", backgroundColor: "#E8E8E8", position: "relative" }}>
          <div
            style={{
              height: "100%",
              backgroundColor: "#F5C842",
              width: tasks.length > 0 ? `${(doneCount / tasks.length) * 100}%` : "0%",
              transition: "width 0.3s",
            }}
          />
        </div>

        {/* Body */}
        <div style={{ padding: "48px", flex: 1 }}>
          {/* Input row */}
          <div style={{ display: "flex", gap: "0", marginBottom: "48px" }}>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addTask()}
              placeholder="NEW TASK"
              style={{
                flex: 1,
                border: "3px solid #111111",
                borderRight: "none",
                padding: "16px 20px",
                fontSize: "14px",
                fontWeight: "700",
                letterSpacing: "2px",
                textTransform: "uppercase",
                outline: "none",
                backgroundColor: "#FFFFFF",
                color: "#111111",
              }}
            />
            <button
              onClick={addTask}
              style={{
                backgroundColor: "#1B4FD8",
                color: "#FFFFFF",
                border: "3px solid #111111",
                padding: "16px 32px",
                fontSize: "14px",
                fontWeight: "900",
                letterSpacing: "3px",
                cursor: "pointer",
                textTransform: "uppercase",
              }}
            >
              ADD
            </button>
          </div>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: "0", marginBottom: "32px", borderBottom: "3px solid #111111" }}>
            {(["all", "active", "done"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "10px 28px",
                  fontSize: "11px",
                  fontWeight: "900",
                  letterSpacing: "3px",
                  textTransform: "uppercase",
                  cursor: "pointer",
                  border: "none",
                  borderBottom: filter === f ? "4px solid #E63329" : "4px solid transparent",
                  backgroundColor: filter === f ? "#111111" : "#FFFFFF",
                  color: filter === f ? "#FFFFFF" : "#888888",
                  marginBottom: "-3px",
                }}
              >
                {f}
              </button>
            ))}
            <div style={{ marginLeft: "auto", padding: "10px 0", fontSize: "11px", color: "#888888", letterSpacing: "2px" }}>
              {filtered.length} ITEMS
            </div>
          </div>

          {/* Task list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0" }}>
            {filtered.length === 0 && (
              <div
                style={{
                  padding: "48px",
                  textAlign: "center",
                  border: "3px solid #E8E8E8",
                  color: "#888888",
                  fontSize: "12px",
                  letterSpacing: "4px",
                  textTransform: "uppercase",
                }}
              >
                NO TASKS
              </div>
            )}
            {filtered.map((task, i) => (
              <div
                key={task.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  borderTop: i === 0 ? "none" : "1px solid #E8E8E8",
                  borderLeft: "3px solid " + (task.completed ? "#888888" : "#1B4FD8"),
                  padding: "20px 24px",
                  backgroundColor: task.completed ? "#F8F8F8" : "#FFFFFF",
                  gap: "16px",
                }}
              >
                {/* Checkbox — geometric square */}
                <button
                  onClick={() => toggleTask(task.id)}
                  style={{
                    width: "24px",
                    height: "24px",
                    border: "3px solid " + (task.completed ? "#888888" : "#111111"),
                    backgroundColor: task.completed ? "#111111" : "#FFFFFF",
                    cursor: "pointer",
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {task.completed && (
                    <div style={{ width: "10px", height: "10px", backgroundColor: "#F5C842" }} />
                  )}
                </button>

                {/* Task text */}
                <span
                  style={{
                    flex: 1,
                    fontSize: "15px",
                    fontWeight: task.completed ? "400" : "700",
                    letterSpacing: "1px",
                    textTransform: "uppercase",
                    color: task.completed ? "#888888" : "#111111",
                    textDecoration: task.completed ? "line-through" : "none",
                  }}
                >
                  {task.text}
                </span>

                {/* Index number */}
                <span style={{ fontSize: "11px", color: "#E8E8E8", fontWeight: "900", letterSpacing: "1px" }}>
                  {String(i + 1).padStart(2, "0")}
                </span>

                {/* Delete button */}
                <button
                  onClick={() => deleteTask(task.id)}
                  style={{
                    width: "32px",
                    height: "32px",
                    backgroundColor: "#E63329",
                    border: "none",
                    color: "#FFFFFF",
                    fontWeight: "900",
                    fontSize: "16px",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer
          style={{
            borderTop: "3px solid #111111",
            padding: "16px 48px",
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div style={{ width: "12px", height: "12px", backgroundColor: "#E63329" }} />
          <div style={{ width: "12px", height: "12px", backgroundColor: "#F5C842" }} />
          <div style={{ width: "12px", height: "12px", backgroundColor: "#1B4FD8" }} />
          <span style={{ marginLeft: "auto", fontSize: "10px", color: "#888888", letterSpacing: "3px" }}>
            FORM FOLLOWS FUNCTION
          </span>
        </footer>
      </div>
    </main>
  );
}
