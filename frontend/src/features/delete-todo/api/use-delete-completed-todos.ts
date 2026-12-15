import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteCompletedTodos } from "../../../entities/todo/api/delete-completed-todos.ts";
import type { ITodo } from "../../../entities/todo/model/types.ts";

const useDeleteCompletedTodos = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCompletedTodos,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previousTodos = queryClient.getQueryData<ITodo[]>(["todos"]);

      queryClient.setQueryData(["todos"], (oldTodos: ITodo[]) => {
        return oldTodos.filter((todo) => !todo.completed);
      });

      return { previousTodos };
    },

    onError: (_err, __, context) => {
      queryClient.setQueryData(["todos"], context?.previousTodos);
      console.error(`Completed todos not deleted: ${_err}`);
    },
  });
};

export default useDeleteCompletedTodos;
