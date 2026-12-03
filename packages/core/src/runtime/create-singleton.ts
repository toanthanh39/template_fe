import { isServer } from "@tanstack/react-query";

/**
 * Lazy singleton for **browser** runtime.
 * On the server, the factory runs every call so request data is not shared across RSC renders.
 */
export const createBrowserSingleton = <T>(factory: () => T): (() => T) => {
  let instance: T | undefined;

  return () => {
    if (isServer) return factory();
    instance ??= factory();
    return instance;
  };
};

/**
 * Process-wide lazy singleton (Node or browser).
 * Use only for pure infra with no request-scoped mutable state.
 */
export const createLazySingleton = <T>(factory: () => T): (() => T) => {
  let instance: T | undefined;
  return () => {
    instance ??= factory();
    return instance;
  };
};
