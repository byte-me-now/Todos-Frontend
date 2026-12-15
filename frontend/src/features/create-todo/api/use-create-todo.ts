import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createTodo } from "../../../entities/todo/api/create-todo.ts";
import type { ITodo } from "../../../entities/todo/model/types.ts";

const useCreateTodo = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createTodo,
    onMutate: async (data) => {
      await queryClient.cancelQueries({ queryKey: ["todos"] });
      const previousTodos = queryClient.getQueryData<ITodo[]>(["todos"]);

      queryClient.setQueryData(["todos"], (oldData: ITodo[]) => [
        data,
        ...oldData,
      ]);

      return { previousTodos };
    },

    onError: (_err, __, context) => {
      queryClient.setQueryData(["todos"], context?.previousTodos);
      console.error(`Todo not created: ${_err}`);
    },
  });
};

export default useCreateTodo;
