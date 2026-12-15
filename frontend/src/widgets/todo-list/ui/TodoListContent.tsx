import { Fragment } from "react";
import { Divider } from "@heroui/divider";
import { TodoItem } from "./TodoItem.tsx";
import { DeleteCompletedTodosBtn } from "../../../features/delete-todo";
import type { ITodo } from "../../../entities/todo/model/types.ts";

interface TodoListContentProps {
  todos: ITodo[];
}

export const TodoListContent = ({ todos }: TodoListContentProps) => {
  return (
    <>
      {todos.length === 0 ? (
        <p className={"text-center py-4"}>У вас пока нет задач :(</p>
      ) : (
        todos.map((todo, index) => (
          <>
            <Fragment key={todo.id}>
              {index > 0 && <Divider />}
              <TodoItem todo={todo} />
            </Fragment>
          </>
        ))
      )}
      <DeleteCompletedTodosBtn />
    </>
  );
};
