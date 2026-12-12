import type {ITodo} from "../../../entities/todo/model/types.ts";
import {Checkbox} from "@heroui/checkbox";
import {Divider} from "@heroui/divider";
import {DeleteTodoButton} from "../../../features/delete-todo";

interface TodoItemProps {
  todo: ITodo;
}

export const TodoItem  = ({ todo }: TodoItemProps) => {
  return (
    <>
      <div className={"flex justify-between"}>
        <Checkbox
          defaultSelected={todo.completed}
          radius={"full"}
          className={"py-5 px-7"}
          classNames={{
            wrapper: [
              "border-black group-data-[hover=true]:before:bg-black/10",
              "group-data-[selected=true]:after:bg-black",
              "group-data-[selected=true]:border-black",
            ].join(" "),
            icon: "text-white",
            label: "text-black text-sm leading-tight",
          }}
        >{todo.title}
        </Checkbox>

        <DeleteTodoButton id={todo.id}/>
      </div>
      <Divider />
    </>
  )
};

