import { Button } from "@heroui/react";
import type { FilteredState } from "../../../widgets/todo-list/ui/TodoList.tsx";
import type { Dispatch, SetStateAction } from "react";

export interface TextI {
  name: "Все" | "Выполненные" | "Активные";
  slug: "all" | "completed" | "active";
}

interface Props {
  text: TextI;
  filter: FilteredState;
  setFilter: Dispatch<SetStateAction<FilteredState>>;
}

export const ButtonTodosFilter = ({ text, filter, setFilter }: Props) => {
  return (
    <Button
      className={`shadow rounded-3xl p-4 ${filter === text.slug ? "bg-black text-white" : ""}`}
      variant={"bordered"}
      onPress={() => setFilter(text.slug)}
    >
      {text.name}
    </Button>
  );
};
