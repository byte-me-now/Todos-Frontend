import {useMutation} from "@tanstack/react-query";
import {createTodo} from "../api/create-todo.ts";
import {useInvalidateTodos} from "../lib/use-invalidate-todos.ts";

const useCreateTodo = () => {
  const invalidateTodos = useInvalidateTodos();

  return useMutation({
    mutationFn: createTodo,
    onSuccess: invalidateTodos,
  })
};

export default useCreateTodo;