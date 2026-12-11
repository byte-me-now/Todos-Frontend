import {useTodos} from "../../../entities/todo";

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
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          {todo.title}
        </li>
      ))}
    </ul>
  );
};

export default TodoList;