import { ReactNode } from "react";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";

import CoreProviders from "../core";
import WorkoutsProvider from "./workouts";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CoreProviders>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <WorkoutsProvider>
          {children}
        </WorkoutsProvider>
      </LocalizationProvider>
    </CoreProviders>
  );
}
