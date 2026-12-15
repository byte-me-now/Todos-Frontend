import { useMutation, useQueryClient } from "@tanstack/react-query";
import { completedTodo } from "../../../entities/todo/api/completed-todo.ts";
import type { ITodo } from "../../../entities/todo/model/types.ts";

const useCompletedTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: completedTodo,
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previousTodos = queryClient.getQueryData(["todos"]);

      queryClient.setQueryData(["todos"], (oldTodos: ITodo[]) => {
        return oldTodos.map((todo: ITodo) =>
          todo.id === data.id ? { ...todo, completed: data.completed } : todo,
        );
      });

      return { previousTodos };
    },

    onError: (_err, __, context) => {
      queryClient.setQueryData(["todos"], context?.previousTodos);
      console.error(`Todo not completed: ${_err}`);
    },
  });
};

export default useCompletedTodo;
