import { useReducer } from "preact/hooks";

/**
 * Hook for forcing some component to update.
 * @returns A function which forces the component to update.
 */
export default function useUpdater() {
  const [, forceUpdate] = useReducer<boolean, any>(b=>!b,false);
  return ()=>forceUpdate(null);
}