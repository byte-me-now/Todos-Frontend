import { api } from "../../../shared/api/axios.ts";
import type { ITodo } from "../model/types.ts";

export const deleteCompletedTodos = async (): Promise<ITodo> => {
  const { data } = await api.delete(`/todos`);

  return data;
};
