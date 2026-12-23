"use client";

import { SubmitEvent, useState } from "react";
import { Todo } from "./lib/definitions";
import TodoItem from "./components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoInput, setTodoInput] = useState("");

  const switchDone = (todoId: string) => {
    const newTodos = todos.map(t => {
      if (t.id === todoId) {
        return { ...t, done: !t.done };
      } else {
        return t;
      }
    });
    setTodos(newTodos);
  };

  const addTodo = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!todoInput.trim().length) return;

    const todoId = crypto?.randomUUID();
    const newTodo = {
      id: todoId,
      text: todoInput,
      done: false,
    };
    setTodos([...todos, newTodo]);
    setTodoInput("");
  };

  return (
    <div className="mx-auto max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 font-medium text-black dark:text-white">
      <div>
        <h1 className="text-xl">A Tisket A Tasket</h1>
      </div>
      <div>
        Hello World. This will be a simple to do app in Next.js and Tailwind
        CSS.
      </div>
      <div className="flex flex-col gap-y-4">
        <div className="flex gap-x-4">
          <form onSubmit={e => addTodo(e)}>
            <input
              id="todo"
              name="todo"
              type="text"
              onChange={e => setTodoInput(e.currentTarget.value)}
              value={todoInput}
            />
            <button type="submit">Add</button>
          </form>
        </div>
        <h2 className="text-xl">Todos</h2>
        <div className="flex flex-col gap-y-4">
          {todos.map((todo: Todo) => {
            return (
              <TodoItem key={todo.id} todo={todo} switchDone={switchDone} />
            );
          })}
        </div>
      </div>
    </div>
  );
}
