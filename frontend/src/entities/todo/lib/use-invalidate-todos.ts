import {useQueryClient} from "@tanstack/react-query";

export const useInvalidateTodos = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: ["todos"]
    })
  }
}