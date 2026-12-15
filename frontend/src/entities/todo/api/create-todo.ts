import { api } from "../../../shared/api/axios.ts";
import type { ITodo } from "../model/types.ts";

interface CreateTodoPayload {
  title: string;
}

export const createTodo = async (
  payload: CreateTodoPayload,
): Promise<ITodo> => {
  const { data } = await api.post<ITodo>("/todos", payload);

  return data;
};
