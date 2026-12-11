import { HeroUIProvider as Provider} from "@heroui/react";

interface HeroUIProviderProps {
  children: React.ReactNode;
}

const HeroUIProvider = ({children}: HeroUIProviderProps) => (
  <Provider>
    {children}
  </Provider>
);

export default HeroUIProvider;