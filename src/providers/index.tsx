import { ReactNode } from "react";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";

import CoreProviders from "../core";
import WorkoutsProvider from "./workouts";
import UsersProvider from "./users";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CoreProviders>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <WorkoutsProvider>
          <UsersProvider>{children}</UsersProvider>
        </WorkoutsProvider>
      </LocalizationProvider>
    </CoreProviders>
  );
}
