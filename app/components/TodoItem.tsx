import { Todo } from "../lib/definitions";

const TodoItem = (props: { todo: Todo; switchDone: (id: string) => void }) => {
  const { todo, switchDone } = props;
  const todoStyling = (done: boolean) => {
    if (done) return "text-gray-500 line-through";
    return "text-black dark:text-white";
  };

  return (
    <div
      className="p-2 rounded-md outline outline-black/5 dark:-outline-offset-1 dark:outline-white/10 font-medium cursor-pointer hover:bg-gray-100"
      onClick={() => switchDone(todo.id)}
    >
      <div className={todoStyling(todo.done)}>{todo.text}</div>
    </div>
  );
};

export default TodoItem;
