import {useMutation} from "@tanstack/react-query";
import {completedTodo} from "../api/completed-todo.ts";

const useCompletedTodo = () => {

  return useMutation({
    mutationFn: completedTodo,
  })
};

export default useCompletedTodo;