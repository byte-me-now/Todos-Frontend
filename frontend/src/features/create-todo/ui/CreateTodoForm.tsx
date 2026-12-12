import {Form, Input} from "@heroui/react";
import CreateTodoButton from "./CreateTodoButton.tsx";
import useCreateTodo from "../../../entities/todo/model/use-create-todo.ts";
import type {SyntheticEvent} from "react";

const CreateTodoForm = () => {
  const createTodoMutation = useCreateTodo();

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();

    if (!title) return;

    createTodoMutation.mutate({ title });
    event.currentTarget.reset();

  }

  return (
    <Form onSubmit={handleSubmit}>
      <Input
        name={"title"}
        isRequired
        placeholder={"Добавить задачу..."}
        type={"text"}
        minLength={4}
        maxLength={64}
        classNames={{
          inputWrapper: "shadow-md"
        }}
        endContent={<CreateTodoButton />}
      />
    </Form>
  )
}

export default CreateTodoForm;