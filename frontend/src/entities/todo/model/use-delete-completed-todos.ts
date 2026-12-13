import {useMutation} from "@tanstack/react-query";
import {useInvalidateTodos} from "../lib/use-invalidate-todos.ts";
import {deleteCompletedTodos} from "../api/delete-completed-todos.ts";

const useDeleteCompletedTodos = () => {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: deleteCompletedTodos,
    onSuccess: invalidateTodos,
  })
};

export default useDeleteCompletedTodos;