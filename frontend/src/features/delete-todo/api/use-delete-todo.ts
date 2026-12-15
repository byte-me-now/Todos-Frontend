import { useMutation } from "@tanstack/react-query";
import { deleteTodo } from "../../../entities/todo/api/delete-todo.ts";
import { useQueryClient } from "@tanstack/react-query";
import type { ITodo } from "../../../entities/todo/model/types.ts";

const useDeleteTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteTodo,
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previousTodos = queryClient.getQueryData<ITodo[]>(["todos"]);

      queryClient.setQueryData(["todos"], (oldData: ITodo[]) => {
        return oldData.filter((todo) => todo.id !== data.id);
      });

      return { previousTodos };
    },

    onError: (_err, __, context) => {
      queryClient.setQueryData(["todos"], context?.previousTodos);
      console.error(`Todo not deleted: ${_err}`);
    },
  });
};

export default useDeleteTodo;
