import { createContext } from "react";
import { type ContextValue } from "./types";

const Context = createContext<ContextValue>(null);
export default Context;
