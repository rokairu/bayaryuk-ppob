import { createContext } from 'react';
import type { SessionActivity } from '../pages/ActivityPage';
export const SessionContext = createContext<{addActivity:(item:SessionActivity)=>void}>({addActivity:()=>undefined});
