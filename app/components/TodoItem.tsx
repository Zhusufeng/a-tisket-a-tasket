import { Todo } from "../lib/definitions";

type TodoItemProps = {
  todo: Todo;
  switchDone: (id: string) => void;
  // handleDelete(id: string) => void;
};

const TodoItem = (props: TodoItemProps) => {
  const { todo, switchDone } = props;
  const todoStyling = (done: boolean) => {
    if (done) return "flex-1 text-gray-500 line-through";
    return "flex-1 text-black dark:text-white";
  };

  const handleDelete = (todoId: string) => {
    console.log("I am deleting", todoId);
  };

  return (
    <div
      className="flex p-2 rounded-md outline outline-black/5 dark:-outline-offset-1 dark:outline-white/10 font-medium cursor-pointer hover:bg-gray-100"
      onClick={() => switchDone(todo.id)}
    >
      <div className={todoStyling(todo.done)}>{todo.text}</div>
      <button
        className="p-2 rounded-md text-xs text-gray-500 hover:bg-gray-500 hover:text-white cursor-pointer"
        onClick={() => handleDelete(todo.id)}
      >
        x
      </button>
    </div>
  );
};

export default TodoItem;
