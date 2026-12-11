import HeroUIProvider from "./providers/HeroUIProvider.tsx";
import {TodosPage} from "../pages/todos";

const App = () => {
  return (
    <HeroUIProvider>
      <TodosPage />
    </HeroUIProvider>
  )
};

export default App;