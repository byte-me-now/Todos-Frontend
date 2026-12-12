import {ButtonTodosFilter, type TextI} from "./ButtonTodosFilter.tsx";
import type {FilteredState} from "../../../widgets/todo-list/ui/TodoList.tsx";
import type {Dispatch, SetStateAction} from "react";

interface TodosFiltersProps {
  filter: FilteredState;
  setFilter: Dispatch<SetStateAction<FilteredState>>;
}

const TodosFilter = ({ filter, setFilter }: TodosFiltersProps) => {
  const textFilterNames: TextI[] = [
    { name: "Все", slug: "all" },
    { name: "Выполненные", slug: "completed" },
  ];

  return (
    <div className="flex gap-2">
      {textFilterNames.map((textFilterName, index) => (
        <ButtonTodosFilter text={textFilterName} key={index} filter={filter} setFilter={setFilter} />
      ))}
    </div>
  )
};

export default TodosFilter;