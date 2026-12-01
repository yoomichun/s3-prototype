"use client";

import Link from "next/link";
import Box from "@mui/material/Box";
import MuiLink from "@mui/material/Link";
import Typography from "@mui/material/Typography";
import EarlierNav from "./EarlierNav";
import BpoReview from "./BpoReview";
import CommentDrawer from "./CommentDrawer";

export default function ChatDrawerView() {
  return (
    <Box sx={{ minHeight: "100vh", display: "flex", flexDirection: "column", bgcolor: "background.default" }}>
      <Box
        role="note"
        sx={(t) => ({
          position: "sticky",
          top: 0,
          zIndex: 2,
          height: t.custom.earlier.bannerHeight,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 2,
          px: 2,
          bgcolor: "primary.light",
        })}
      >
        <Typography variant="body2" noWrap>
          Earlier version: the original chat drawer
        </Typography>
        <MuiLink component={Link} href="/" variant="body2" underline="always" noWrap sx={{ fontWeight: "fontWeightMedium" }}>
          Back to current version
        </MuiLink>
      </Box>
      <Box sx={{ display: "flex", flex: 1 }}>
        <EarlierNav />
        <Box component="main" sx={{ flex: 1, minWidth: 0 }}>
          <BpoReview />
        </Box>
        <CommentDrawer />
      </Box>
    </Box>
  );
}
