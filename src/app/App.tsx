import { Button } from "@heroui/react";
import HeroUIProvider from "./providers/HeroUIProvider.tsx";

const App = () => {
  return (
    <HeroUIProvider>
      <div className="flex min-h-screen items-center justify-center ">
        <Button color={"primary"} size={"lg"}>
          Hello HeroUI V2
        </Button>
      </div>
    </HeroUIProvider>
  )
};

export default App;