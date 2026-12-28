import { Todo } from "../lib/definitions";

type TodoItemProps = {
  todo: Todo;
  switchDone: (id: string) => void;
  handleDelete: (id: string) => void;
};

const TodoItem = (props: TodoItemProps) => {
  const { todo, switchDone, handleDelete } = props;
  const todoStyling = (done: boolean) => {
    if (done) return "flex-1 text-gray-500 line-through";
    return "flex-1 text-black dark:text-white";
  };

  return (
    <div className="flex items-center p-2 rounded-md outline outline-black/5 dark:-outline-offset-1 dark:outline-white/10 font-medium cursor-pointer hover:bg-gray-100">
      <div
        className={todoStyling(todo.done)}
        onClick={() => switchDone(todo.id)}
      >
        {todo.text}
      </div>
      <button
        className="p-2 rounded-md text-xs text-gray-500 hover:bg-gray-500 hover:text-white cursor-pointer"
        onClick={() => handleDelete(todo.id)}
        aria-label="Delete todo"
      >
        x
      </button>
    </div>
  );
};

export default TodoItem;
