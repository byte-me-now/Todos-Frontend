import {Checkbox} from "@heroui/checkbox";
import type {ITodo} from "../../../entities/todo/model/types.ts";
import useCompletedTodo from "../../../entities/todo/model/use-completed-todo.ts";

const CheckboxCompletedTodo = ({ todo }: { todo: ITodo}) => {
  const completedTodoMutation = useCompletedTodo();

  const handleSubmit = (isSelected: boolean) => {
    console.log('yes')
    completedTodoMutation.mutate({
      id: todo.id,
      completed: isSelected
    })
  }

  return (
    <Checkbox
      defaultSelected={todo.completed}
      onValueChange={handleSubmit}
      radius={"full"}
      className={"py-5 px-7"}
      lineThrough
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
  )
}

export default CheckboxCompletedTodo;