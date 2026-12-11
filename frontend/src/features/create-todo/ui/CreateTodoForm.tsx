import {Form, Input} from "@heroui/react";
import CreateTodoButton from "./CreateTodoButton.tsx";

const CreateTodoForm = () => {
  return (
    <Form>
      <Input
        isRequired
        errorMessage={"Пожалуйста, введите валидный текст."}
        placeholder={"Добавить задачу..."}
        type={"text"}
        classNames={{
          inputWrapper: "shadow-md"
        }}
        endContent={<CreateTodoButton />}
      />
    </Form>
  )
}

export default CreateTodoForm;