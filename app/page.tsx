"use client";

import { SubmitEvent, useState } from "react";
import { Todo } from "./lib/definitions";
import TodoItem from "./components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [todoInput, setTodoInput] = useState("");

  const switchDone = (todoId: string): void => {
    const newTodos = todos.map(t => {
      if (t.id === todoId) {
        return { ...t, done: !t.done };
      } else {
        return t;
      }
    });
    setTodos(() => newTodos);
  };

  const addTodo = (e: SubmitEvent) => {
    e.preventDefault();
    const input = todoInput.trim();
    if (!input.length) return;

    const todoId = crypto?.randomUUID();
    const newTodo = {
      id: todoId,
      text: input,
      done: false,
    };
    setTodos(prev => [...prev, newTodo]);
    setTodoInput("");
  };

  const handleDelete = (todoId: string) => {
    const todoIndex = todos.findIndex(t => t.id === todoId);
    const newTodos = todos
      .slice(0, todoIndex)
      .concat(todos.slice(todoIndex + 1));
    setTodos(() => newTodos);
  };

  return (
    <div className="mx-auto max-w-lg items-center gap-x-4 rounded-xl bg-white p-6 shadow-lg outline outline-black/5 dark:bg-slate-800 dark:shadow-none dark:-outline-offset-1 dark:outline-white/10 font-medium">
      <div>
        <h1 className="text-xl text-black dark:text-white">
          A Tisket A Tasket
        </h1>
      </div>
      <div>This is a simple to do app in Next.js and Tailwind CSS.</div>
      <div className="flex flex-col gap-y-4">
        <form className="flex gap-x-2" onSubmit={addTodo}>
          <label className="sr-only" htmlFor="todo">
            Add a todo
          </label>
          <input
            className="flex-1 rounded-md p-2 outline outline-black/5"
            id="todo"
            name="todo"
            type="text"
            onChange={e => setTodoInput(e.currentTarget.value)}
            placeholder="Take out trash"
            value={todoInput}
          />
          <button
            className="rounded-md p-2 text-white bg-violet-500 hover:bg-violet-600 focus:outline-1 focus:outline-offset-1"
            type="submit"
          >
            Add
          </button>
        </form>
        <h2 className="text-xl text-black dark:text-white">Todos</h2>
        <div className="flex flex-col gap-y-2">
          {todos.length ? (
            todos.map((todo: Todo) => {
              return (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  switchDone={switchDone}
                  handleDelete={handleDelete}
                />
              );
            })
          ) : (
            <div>Nothing to do yet.</div>
          )}
        </div>
      </div>
    </div>
  );
}
