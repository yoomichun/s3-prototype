"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {
  commentAudiences,
  commentThreads,
  dispositionManager,
  type CommentAudience,
  type CommentEntry,
} from "@/data/earlierChat";

const semibold = { fontWeight: "fontWeightMedium" } as const;

const stamp = (now: Date) => ({
  date: now.toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "2-digit" }),
  time: now.toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" }),
});

export default function CommentDrawer() {
  const [open, setOpen] = useState(false);
  // Next keeps a left page mounted but hidden, so close the drawer on the way out for the next visit
  useLayoutEffect(() => () => setOpen(false), []);
  const [audience, setAudience] = useState<CommentAudience>("Agent");
  const [threads, setThreads] = useState(commentThreads);
  const [drafts, setDrafts] = useState<Record<CommentAudience, string>>({ Agent: "", Seller: "" });
  const scroller = useRef<HTMLDivElement>(null);
  const draft = drafts[audience];

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    const entry: CommentEntry = { id: crypto.randomUUID(), ...stamp(new Date()), ...dispositionManager, text };
    setThreads((current) => ({ ...current, [audience]: [entry, ...current[audience]] }));
    setDrafts((current) => ({ ...current, [audience]: "" }));
    // The new message lands at the top of the history
    scroller.current?.scrollTo({ top: 0, behavior: "smooth" });
  };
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
        ref={scroller}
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
                <Tabs
                  value={audience}
                  onChange={(_, value: CommentAudience) => setAudience(value)}
                  aria-label="Comment history"
                  sx={{ width: "fit-content", height: 36, minHeight: 36, borderBottom: 1, borderColor: "divider" }}
                >
                  {commentAudiences.map((name) => (
                    <Tab
                      key={name}
                      value={name}
                      label={name}
                      sx={{
                        minWidth: 0,
                        height: 36,
                        minHeight: 36,
                        px: 1.5,
                        py: 1,
                        typography: "body2",
                        textTransform: "none",
                        color: "text.primary",
                      }}
                    />
                  ))}
                </Tabs>
              </Box>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2, px: 2 }}>
                {threads[audience].map((comment) => (
                  <Box key={comment.id} sx={{ display: "flex", flexDirection: "column", gap: comment.roomy ? 2 : 1, pt: 1, pb: 2 }}>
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
                    <Typography variant="body2" sx={{ mt: comment.roomy ? 0 : 1, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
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

            <Box
              component="form"
              onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                send();
              }}
              sx={{ display: "flex", flexDirection: "column", gap: 2, p: 2, alignItems: "flex-start" }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
                <Typography variant="body2" sx={semibold}>
                  Message {audience}
                </Typography>
                <Typography variant="caption" sx={{ color: "text.secondary" }}>
                  {/* "Vied" is the wording in the Figma design */}
                  {audience === "Agent" ? "Vied by the Agent only." : "Viewed by the Seller only."}
                </Typography>
              </Box>
              <TextField
                multiline
                rows={4}
                fullWidth
                value={draft}
                onChange={(e) => setDrafts((current) => ({ ...current, [audience]: e.target.value }))}
                onKeyDown={(e) => {
                  // Enter sends, Shift+Enter starts a new line
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                    e.preventDefault();
                    send();
                  }
                }}
                slotProps={{ htmlInput: { "aria-label": `Message ${audience}` } }}
                sx={{ "& .MuiOutlinedInput-root": { height: 120, alignItems: "flex-start", px: 1.5, py: 1.5 } }}
              />
              <Button type="submit" variant="contained" sx={{ typography: "caption", ...semibold, px: 1.5, py: 1, minWidth: 0 }}>
                Send
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
