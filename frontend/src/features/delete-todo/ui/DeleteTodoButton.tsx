import { Trash } from "lucide-react";
import useDeleteTodo from "../api/use-delete-todo.ts";

const DeleteTodoButton = ({ id }: { id: number }) => {
  const deleteTodoMutation = useDeleteTodo();

  const handleSubmit = () => {
    deleteTodoMutation.mutate({ id });
  };

  return (
    <Trash
      color="#000000"
      onClick={handleSubmit}
      strokeWidth={1}
      className="mr-5 my-auto hover:scale-115 cursor-pointer transition-all"
    />
  );
};

export default DeleteTodoButton;
