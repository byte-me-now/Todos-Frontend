import {Plus} from "lucide-react";
import {Button} from "@heroui/react"

const CreateTodoButton = () => (
  <Button isIconOnly type={"submit"} variant={'light'} className={"rounded-full shadow bg-white min-w-0 w-auto h-auto p-0"}>
    <Plus color="#000000" strokeWidth={1} />
  </Button>
);

export default CreateTodoButton;