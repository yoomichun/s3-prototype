"use client";

import { useState } from "react";
import Link from "next/link";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import FloatingPill from "./FloatingPill";
import { notesColors } from "./notesColors";
import { earlierVersions } from "@/data/earlierVersions";

export default function EarlierVersionsMenu({ compact }: { compact: boolean }) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const open = Boolean(anchor);
  const close = () => setAnchor(null);

  return (
    <>
      <FloatingPill
        width={200}
        compactWidth={compact ? 130 : undefined}
        active={open}
        onClick={(e) => setAnchor(e.currentTarget)}
        aria-haspopup="menu"
        aria-expanded={open}
      >
        Earlier versions
      </FloatingPill>
      <Menu
        anchorEl={anchor}
        open={open}
        onClose={close}
        disableScrollLock
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
        transformOrigin={{ vertical: "bottom", horizontal: "center" }}
        slotProps={{
          paper: { sx: { mt: -1.5, minWidth: 200, borderRadius: 2, border: `1px solid ${notesColors.accent}` } },
        }}
      >
        {earlierVersions.map((version) => (
          <MenuItem key={version.href} component={Link} href={version.href} onClick={close} sx={{ typography: "body1" }}>
            {version.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
