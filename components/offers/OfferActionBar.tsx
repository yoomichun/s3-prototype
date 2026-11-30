"use client";

import { useEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { alpha } from "@mui/material/styles";

// Left to right, with the button widths from Figma (node 131:19227)
const actions = [
  { label: "Decline offer", primary: false, width: 140 },
  { label: "Negotiate offer", primary: false, width: 157 },
  { label: "Accept offer", primary: true, width: 136 },
];

/** The left nav's current width, followed while it collapses or expands. Null until measured. */
function useLeftNavWidth() {
  const [width, setWidth] = useState<number | null>(null);
  useEffect(() => {
    const nav = document.getElementById("left-nav");
    if (!nav) return;
    const observer = new ResizeObserver(() => setWidth(nav.getBoundingClientRect().width));
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);
  return width;
}

/** Action bar fixed to the bottom of the window on offer pages, beside the left nav. The buttons are visual only for now. */
export default function OfferActionBar() {
  const navWidth = useLeftNavWidth();
  return (
    <Box
      role="group"
      aria-label="Offer actions"
      sx={(t) => ({
        position: "fixed",
        left: navWidth ?? t.custom.layout.navWidth,
        // Figma stops the bar one gutter short of the window edge, level with the right panel
        right: t.custom.layout.contentGutter,
        bottom: 0,
        // Above the page and right panel; below dialogs
        zIndex: 1200,
        height: t.custom.layout.actionBarHeight,
        display: "flex",
        alignItems: "center",
        // The first button lines up with the left edge of the page cards
        justifyContent: "flex-start",
        pl: `${t.custom.layout.contentGutter}px`,
        gap: 3,
        bgcolor: alpha(t.palette.common.white, 0.95),
      })}
    >
      {actions.map((action) => (
        <Button
          key={action.label}
          variant={action.primary ? "contained" : "outlined"}
          disableElevation
          sx={(t) => ({
            width: action.width,
            height: 40,
            px: 3,
            py: 1,
            borderRadius: "4px",
            whiteSpace: "nowrap",
            fontSize: 16,
            lineHeight: "24px",
            fontWeight: t.typography.fontWeightMedium,
            ...(action.primary
              ? { bgcolor: "primary.main", color: "common.white", "&:hover": { bgcolor: "primary.dark" } }
              : {
                  bgcolor: "common.white",
                  color: "primary.main",
                  border: `1px solid ${t.palette.primary.main}`,
                  "&:hover": { bgcolor: "primary.light", border: `1px solid ${t.palette.primary.main}` },
                }),
          })}
        >
          {action.label}
        </Button>
      ))}
    </Box>
  );
}
