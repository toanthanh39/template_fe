export const createQueryKeys = <TScope extends string>(scope: TScope) => {
  const all = [scope] as const;
  return {
    all,
    lists: () => [...all, "list"] as const,
    list: (filters: unknown) => [...all, "list", filters] as const,
    details: () => [...all, "detail"] as const,
    detail: (id: string | number) => [...all, "detail", id] as const,
  };
};
