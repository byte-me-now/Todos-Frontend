import HeroUIProvider from "./providers/HeroUIProvider.tsx";
import TanStackProvider from "./providers/TanStackProvider.tsx";
import {TodosPage} from "../pages/todos";

const App = () => {
  return (
    <TanStackProvider>
      <HeroUIProvider>
        <TodosPage />
      </HeroUIProvider>
    </TanStackProvider>
  )
};

export default App;