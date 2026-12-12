import {useTodos} from "../../../entities/todo";
import {TodoItem} from "./TodoItem.tsx";
import {Card} from "@heroui/react"

const TodoList = () => {
  const {
    data: todos,
    isPending,
    isError,
  } = useTodos();

  if (isPending) {
    return <p>Загрузка задач...</p>
  }

  if (isError) {
    return <p>Не удалось загрузить задачи</p>;
  }

  return (
    <Card>
      {todos.map((todo) => (
        <TodoItem todo={todo} key={todo.id}/>
      ))}
    </Card>
  );
};

export default TodoList;