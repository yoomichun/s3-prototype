"use client";

import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import { alpha } from "@mui/material/styles";

// Left to right, with the button widths from Figma (node 131:19227)
const actions = [
  { label: "Decline offer", color: "error.main", width: 113 },
  { label: "Negotiate offer", color: "warning.main", width: 127 },
  { label: "Accept offer", color: "primary.main", width: 109 },
] as const;

/** Action bar fixed to the bottom of the window on offer pages. The buttons are visual only for now. */
export default function OfferActionBar() {
  return (
    <Box
      role="group"
      aria-label="Offer actions"
      sx={(t) => ({
        position: "fixed",
        left: 0,
        right: 0,
        bottom: 0,
        // Above the page, nav and right panel; below dialogs
        zIndex: 1200,
        height: t.custom.layout.actionBarHeight,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
        bgcolor: alpha(t.palette.common.white, 0.95),
      })}
    >
      {actions.map((action) => (
        <Button
          key={action.label}
          variant="contained"
          disableElevation
          sx={{
            width: action.width,
            height: 32,
            px: 2,
            py: 0.75,
            borderRadius: "4px",
            whiteSpace: "nowrap",
            typography: "button",
            color: "common.white",
            bgcolor: action.color,
            "&:hover": { bgcolor: action.color, filter: "brightness(0.92)" },
          }}
        >
          {action.label}
        </Button>
      ))}
    </Box>
  );
}
