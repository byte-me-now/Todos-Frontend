import { api } from "../../../shared/api/axios.ts";
import type { ITodo } from "../model/types.ts";

interface DeleteTodoPayload {
  id: number;
}

export const deleteTodo = async (
  payload: DeleteTodoPayload,
): Promise<ITodo> => {
  const { data } = await api.delete(`/todos/${payload.id}`);

  return data;
};
