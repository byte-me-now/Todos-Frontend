import {useMutation} from "@tanstack/react-query";
import {completedTodo} from "../api/completed-todo.ts";
import {useInvalidateTodos} from "../lib/use-invalidate-todos.ts";

const useCompletedTodo = () => {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: completedTodo,
    onSuccess: invalidateTodos,
  })
};

export default useCompletedTodo;