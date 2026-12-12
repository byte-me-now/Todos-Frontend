import {useMutation} from "@tanstack/react-query";
import {deleteTodo} from "../api/delete-todo.ts";
import {useInvalidateTodos} from "../lib/use-invalidate-todos.ts";

const useDeleteTodo = () => {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: deleteTodo,
    onSuccess: invalidateTodos,
  })
};

export default useDeleteTodo;