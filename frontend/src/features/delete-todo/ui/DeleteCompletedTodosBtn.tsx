import { Trash } from "lucide-react";
import useDeleteCompletedTodos from "../api/use-delete-completed-todos.ts";

const DeleteCompletedTodosBtn = () => {
  const deleteCompletedTodosMutation = useDeleteCompletedTodos();

  const handleSubmit = () => {
    deleteCompletedTodosMutation.mutate();
  };

  return (
    <div
      onClick={handleSubmit}
      className={
        "flex py-3 px-5 gap-2 bg-gray-100 cursor-pointer text-sm items-center text-gray-600"
      }
    >
      <Trash strokeWidth={1} />
      Очистить выполненные
    </div>
  );
};

export default DeleteCompletedTodosBtn;
