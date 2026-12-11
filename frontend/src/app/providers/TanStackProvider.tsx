import {QueryClientProvider, QueryClient} from "@tanstack/react-query";
import * as React from "react";

const TanStackProvider = ({children}: {children: React.ReactNode}) => {
  const queryClient = new QueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
};

export default TanStackProvider;