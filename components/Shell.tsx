"use client";

import { usePathname } from "next/navigation";
import Box from "@mui/material/Box";
import LeftNav from "./LeftNav";
import TopBar from "./TopBar";
import RightPanel from "./RightPanel";
import { DashboardResetProvider, useDashboardReset } from "./DashboardReset";
import { isEarlierVersion } from "@/data/earlierVersions";

// Pages render their main column as the first child (auto-placed in column 1, row 1).
// A page can add a full-width section under the panel row with `gridColumn: "1 / -1"`.
export default function Shell({ children }: { children: React.ReactNode }) {
  return (
    <DashboardResetProvider>
      <ShellLayout>{children}</ShellLayout>
    </DashboardResetProvider>
  );
}

function ShellLayout({ children }: { children: React.ReactNode }) {
  const { resetKey } = useDashboardReset();
  // Earlier version pages bring their own nav and drawer
  if (isEarlierVersion(usePathname())) return <>{children}</>;
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "background.default" }}>
      <LeftNav />
      <Box
        component="main"
        sx={(t) => ({ flex: 1, minWidth: 0, px: `${t.custom.layout.contentGutter}px`, pt: 2, pb: 11 })}
      >
        <TopBar />
        <Box
          sx={(t) => ({
            display: "grid",
            gridTemplateColumns: `minmax(0, 1fr) ${t.custom.layout.rightPanelWidth}px`,
            columnGap: `${t.custom.layout.contentGutter}px`,
            alignItems: "start",
            mt: 5,
          })}
        >
          {children}
          <RightPanel key={resetKey} />
        </Box>
      </Box>
    </Box>
  );
}
