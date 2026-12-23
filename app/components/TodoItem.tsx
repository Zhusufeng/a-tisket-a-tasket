import { MouseEventHandler } from "react";
import { Todo } from "../lib/definitions";

const TodoItem = (props: {
  todo: Todo;
  switchDone: (id: string) => MouseEventHandler<HTMLDivElement> | undefined;
}) => {
  const { todo, switchDone } = props;
  const todoStyling = (done: boolean) => {
    if (done) return "line-through";
    return "";
  };

  return (
    <div
      className="p-4 rounded-xl outline outline-black/5 dark:-outline-offset-1 dark:outline-white/10 font-medium text-black dark:text-white cursor-pointer"
      onClick={() => switchDone(todo.id)}
    >
      <div className={todoStyling(todo.done)}>{todo.text}</div>
    </div>
  );
};

export default TodoItem;
