import {useTodos} from "../../../entities/todo";
import {TodoItem} from "./TodoItem.tsx";
import {Card} from "@heroui/react"
import {useState} from "react";
import {TodosFilter} from "../../../features/filter-todos";

export type FilteredState = "all" | "completed"

const TodoList = () => {
  const {
    data: todos,
    isPending,
    isError,
  } = useTodos();

  const [ filteredTodos, setFilteredTodos ] = useState<FilteredState>("all");

  if (isPending) {
    return <p>Загрузка задач...</p>
  }

  if (isError) {
    return <p>Не удалось загрузить задачи</p>;
  }

  return (
    <>
      <TodosFilter filter={filteredTodos} setFilter={setFilteredTodos} />
      <Card>
        {todos.map((todo) => (
          <TodoItem todo={todo} key={todo.id}/>
        ))}
      </Card>
    </>
  );
};

export default TodoList;