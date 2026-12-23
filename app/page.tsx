"use client";

import { useState } from "react";
import { Todo } from "./lib/definitions";
import TodoItem from "./components/TodoItem";

export default function Home() {
  const exampleTodos: Todo[] = [
    {
      id: "todo-1",
      text: "Add feature to A Tisket A Tasket",
      done: false,
    },
    {
      id: "todo-2",
      text: "Wash lights laundry",
      done: true,
    },
    {
      id: "todo-3",
      text: "Scrub the floors",
      done: false,
    },
    {
      id: "todo-4",
      text: "Make dentist appointment",
      done: false,
    },
  ];

  const [todos, setTodos] = useState(exampleTodos);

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

  return (
    <div className="mx-auto max-w-sm items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 font-medium text-black dark:text-white">
      <div>
        <h1 className="text-xl">A Tisket A Tasket</h1>
      </div>
      <div>
        Hello World. This will be a simple to do app in Next.js and Tailwind
        CSS.
      </div>
      <div>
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
