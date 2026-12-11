import { TodoHeader } from "../../../widgets/todo-header";
import {CreateTodoForm} from "../../../features/create-todo";

const TodosPage = () => {
  return (
    <div className="flex flex-col gap-5 justify-center min-h-screen w-125 mx-auto">
      <TodoHeader />
      <CreateTodoForm />
    </div>
  )
};

export default TodosPage;