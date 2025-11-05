import { useRouter } from "next/navigation";
import { useCallback } from "react";

const useNavigation = (): ((path: string) => void) => {
  const router = useRouter();

  const push = useCallback(
    (path: string) => {
      router.push(path);
    },
    [router],
  );

  return push;
};

export default useNavigation;
