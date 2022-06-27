import { ReactNode } from "react";
import LocalizationProvider from "@mui/lab/LocalizationProvider";
import AdapterDateFns from "@mui/lab/AdapterDateFns";

import CoreProviders from "../core";
import WorkoutsProvider from "./workouts";
import UsersProvider from "./users";
import FilterProvider from "./filterprovider";

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <CoreProviders>
      <LocalizationProvider dateAdapter={AdapterDateFns}>
        <WorkoutsProvider>
          <UsersProvider>
            <FilterProvider>
              {children}
            </FilterProvider>
          </UsersProvider>
        </WorkoutsProvider>
      </LocalizationProvider>
    </CoreProviders>
  );
}
