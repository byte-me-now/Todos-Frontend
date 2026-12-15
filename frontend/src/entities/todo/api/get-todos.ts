import { api } from "../../../shared/api/axios.ts";
import type { ITodo } from "../model/types.ts";

export const getTodos = async (): Promise<ITodo[]> => {
  const { data } = await api.get<ITodo[]>("/todos");
  return data;
};
