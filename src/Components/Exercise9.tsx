import React, { useEffect, useState } from "react";

type Todo = { id: string; title: string };

const KEY = "todos_only_add_v1";

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    try {
      const raw = localStorage.getItem(KEY);
      return raw ? (JSON.parse(raw) as Todo[]) : [];
    } catch {
      return [];
    }
  });
  const [value, setValue] = useState("");
  const [error, setError] = useState<"" | "EMPTY" | "DUP">("");

  // lưu localStorage khi danh sách đổi
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(todos));
  }, [todos]);

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const title = value.trim();

    if (!title) {
      setError("EMPTY");
      return;
    }
    const dup = todos.some(
      (t) => t.title.trim().toLowerCase() === title.toLowerCase()
    );
    if (dup) {
      setError("DUP");
      return;
    }

    setTodos((prev) => [{ id: crypto.randomUUID(), title }, ...prev]);
    setValue("");
    setError("");
  };

  return (
    <div style={page}>
      <div style={card}>
        <h2 style={{ textAlign: "center", marginBottom: 12 }}>Danh sách công việc</h2>

        <form onSubmit={addTodo} style={{ display: "flex", gap: 8, position: "relative" }}>
          <input
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              setError("");
            }}
            placeholder="Nhập tên công việc"
            style={input}
          />
          <button type="submit" style={btn}>Thêm</button>

          <div style={{ position: "absolute", left: 0, top: 40 }}>
            {error === "EMPTY" && (
              <span style={err}>Tên công việc không được để trống</span>
            )}
            {error === "DUP" && (
              <span style={err}>Tên công việc không được trùng</span>
            )}
          </div>
        </form>

        <div style={{ marginTop: 16 }}>
          {todos.map((t) => (
            <div key={t.id} style={row}>• {t.title}</div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* --- styles inline đơn giản --- */
const page: React.CSSProperties = {
  minHeight: "100vh",
  background: "#f9fafb",
  display: "grid",
  placeItems: "center",
  padding: 24,
};
const card: React.CSSProperties = {
  width: 760,
  maxWidth: "95vw",
  background: "#fff",
  border: "1px solid #e5e7eb",
  borderRadius: 12,
  padding: 20,
  boxShadow: "0 10px 30px rgba(0,0,0,.05)",
};
const input: React.CSSProperties = {
  flex: 1,
  height: 36,
  borderRadius: 8,
  padding: "0 12px",
  border: "1px solid #e5e7eb",
  outline: "none",
};
const btn: React.CSSProperties = {
  height: 36,
  background: "#2563eb",
  color: "#fff",
  border: "none",
  borderRadius: 8,
  padding: "0 14px",
  cursor: "pointer",
};
const err: React.CSSProperties = { color: "#ef4444", fontSize: 13 };
const row: React.CSSProperties = {
  padding: "8px 4px",
  borderBottom: "1px dashed #eee",
};
