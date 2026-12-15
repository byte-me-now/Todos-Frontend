import type { ITodo } from "../../../entities/todo/model/types.ts";
import { DeleteTodoButton } from "../../../features/delete-todo";
import { CheckboxCompletedTodo } from "../../../features/set-completed-todo";

interface TodoItemProps {
  todo: ITodo;
}

export const TodoItem = ({ todo }: TodoItemProps) => {
  return (
    <>
      <div className={"flex justify-between"}>
        <CheckboxCompletedTodo todo={todo} />
        <DeleteTodoButton id={todo.id} />
      </div>
    </>
  );
};
