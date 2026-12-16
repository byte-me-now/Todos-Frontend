import { useTodos } from "../../../entities/todo/index.ts";
import { Card } from "@heroui/react";
import { useMemo, useState } from "react";
import { TodosFilter } from "../../../features/filter-todos";
import { TodoListContent } from "./TodoListContent.tsx";

export type FilteredState = "all" | "completed" | "active";

const TodoList = () => {
  const { data: todos, isPending, isError } = useTodos();
  const [filteredTodos, setFilteredTodos] = useState<FilteredState>("all");
  const filterTodos = useMemo(() => {
    const todosList = todos ?? [];
    if (filteredTodos === "completed") {
      return todosList.filter((todo) => todo.completed);
    }
    if (filteredTodos === "active") {
      return todosList.filter((todo) => !todo.completed);
    }

    return todosList;
  }, [todos, filteredTodos]);

  if (isPending) return <p className={"text-center py-4"}>Загрузка задач...</p>;

  if (isError)
    return <p className={"text-center py-4"}>Не удалось загрузить задачи</p>;

  return (
    <>
      <TodosFilter
        filter={filteredTodos}
        setFilter={setFilteredTodos}
        count={filterTodos.length}
      />
      <Card>
        <TodoListContent todos={filterTodos} />
      </Card>
    </>
  );
};

export default TodoList;
