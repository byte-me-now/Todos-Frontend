import { api } from "../../../shared/api/axios.ts";
import type { ITodo } from "../model/types.ts";

interface CompleteTodoPayload {
  id: number;
  completed: boolean;
}

export const completedTodo = async (
  payload: CompleteTodoPayload,
): Promise<ITodo> => {
  const { data } = await api.patch(`todos/${payload.id}`, {
    completed: payload.completed,
  });

  return data;
};
