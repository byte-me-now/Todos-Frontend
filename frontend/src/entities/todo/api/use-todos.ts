import { useQuery } from "@tanstack/react-query";
import { getTodos } from "./get-todos.ts";

const useTodos = () => {
  return useQuery({
    queryKey: ["todos"],
    queryFn: getTodos,
  });
};

export default useTodos;
