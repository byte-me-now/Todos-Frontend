import { TodoHeader } from "../../../widgets/todo-header";
import {CreateTodoForm} from "../../../features/create-todo";
import {TodoList} from "../../../widgets/todo-list";

const TodosPage = () => {
  return (
    <div className="flex flex-col gap-5 justify-center min-h-screen w-125 mx-auto">
      <TodoHeader />
      <CreateTodoForm />
      <TodoList />
    </div>
  )
};

export default TodosPage;