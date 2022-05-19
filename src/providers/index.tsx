import { ReactNode } from "react";

import CoreProviders from "../core";
import WorkoutsProvider from "./workouts";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CoreProviders>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <WorkoutsProvider>{children}</WorkoutsProvider>
      </LocalizationProvider>
    </CoreProviders>
  );
}
