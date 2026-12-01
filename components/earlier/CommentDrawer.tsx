"use client";

import { useLayoutEffect, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import { comments } from "@/data/earlierChat";

const semibold = { fontWeight: "fontWeightMedium" } as const;

export default function CommentDrawer() {
  const [open, setOpen] = useState(false);
  // Next keeps a left page mounted but hidden, so close the drawer on the way out for the next visit
  useLayoutEffect(() => () => setOpen(false), []);
  // Closed content fades out and leaves the tab order once the slide has finished
  const hideWhenClosed = {
    opacity: open ? 1 : 0,
    visibility: open ? "visible" : "hidden",
    transition: "opacity 250ms ease, visibility 250ms",
  } as const;

  return (
    <Box
      component="aside"
      aria-label="Comments"
      sx={(t) => ({
        width: open ? t.custom.earlier.drawerWidth : t.custom.earlier.drawerCollapsedWidth,
        flexShrink: 0,
        borderLeft: `${t.custom.earlier.drawerBorder}px solid ${t.palette.slate[100]}`,
        transition: "width 250ms ease",
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
      })}
    >
      <Box
        sx={(t) => ({
          position: "sticky",
          top: t.custom.earlier.bannerHeight,
          maxHeight: `calc(100vh - ${t.custom.earlier.bannerHeight}px)`,
          overflowX: "hidden",
          overflowY: "auto",
        })}
      >
        {/* Fixed width, so the content slides with the drawer edge instead of reflowing */}
        <Box sx={(t) => ({ width: t.custom.earlier.drawerWidth - t.custom.earlier.drawerBorder, display: "flex", flexDirection: "column" })}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, p: 2 }}>
            <IconButton
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-label={open ? "Collapse comments" : "Open comments"}
              sx={{ p: 1 }}
            >
              <Box component="img" src="/assets/earlier/menu-bars.svg" alt="" sx={{ width: 24, height: 24 }} />
            </IconButton>
            <Typography variant="h4" component="h2" sx={{ lineHeight: "28px", ...hideWhenClosed }}>
              Comments
            </Typography>
          </Box>

          <Box sx={{ display: "flex", flexDirection: "column", gap: "100px", ...hideWhenClosed }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 3, pt: 3, pb: 2, borderBottom: 1, borderColor: "divider" }}>
              <Box sx={{ px: 2 }}>
                <Box sx={{ display: "flex", width: "fit-content", height: 36, borderBottom: 1, borderColor: "divider" }}>
                  {["Agent", "Seller"].map((tab, i) => (
                    <Typography
                      key={tab}
                      variant="body2"
                      sx={{ height: 36, px: 1.5, py: 1, ...(i === 0 && { color: "primary.main", borderBottom: 2, borderColor: "primary.main" }) }}
                    >
                      {tab}
                    </Typography>
                  ))}
                </Box>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, px: 2 }}>
                {comments.map((comment, i) => (
                  <Box key={comment.date} sx={{ display: "flex", flexDirection: "column", gap: i === 0 ? 1 : 2, pt: 1, pb: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <Typography variant="body2" sx={semibold}>
                        {comment.date}
                      </Typography>
                      <Typography variant="caption">{comment.time}</Typography>
                    </Box>
                    <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5, color: "text.secondary" }}>
                      <Typography variant="body2">{comment.name}</Typography>
                      <Typography variant="caption">{comment.role}</Typography>
                    </Box>
                    <Typography variant="body2" sx={{ mt: i === 0 ? 1 : 0 }}>
                      {comment.text}
                    </Typography>
                  </Box>
                ))}
                <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
                  <Box component="img" src="/assets/earlier/clock.svg" alt="" sx={{ width: 24, height: 24 }} />
                  <Typography variant="caption" sx={{ color: "text.secondary", ...semibold }}>
                    End of History
                  </Typography>
                </Box>
              </Box>
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2, alignItems: "flex-start" }}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography variant="body2" sx={semibold}>
                  Message Agent
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  Vied by the Agent only.
                </Typography>
              </Box>
              <TextField
                multiline
                rows={4}
                fullWidth
                slotProps={{ htmlInput: { "aria-label": "Message Agent" } }}
                sx={{ "& .MuiOutlinedInput-root": { height: 120, alignItems: "flex-start", px: 1.5, py: 1.5 } }}
              />
              <Button variant="contained" sx={{ typography: "caption", ...semibold, px: 1.5, py: 1, minWidth: 0 }}>
                Send
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
