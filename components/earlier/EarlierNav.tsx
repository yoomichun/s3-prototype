"use client";

import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { navFooter, navMain, type NavEntry } from "@/data/earlierChat";

const asset = (name: string) => `/assets/earlier/${name}.svg`;

// Position and size of each logo piece, as laid out in Figma
const logoPieces = [
  [85.88, 13.93, 8.866, 9.626],
  [74.73, 13.93, 10.134, 9.626],
  [41.04, 13.93, 10.133, 9.626],
  [30.15, 13.93, 10.133, 9.626],
  [24.32, 14.19, 6.84, 9.12],
  [59.03, 13.93, 8.106, 9.626],
  [67.64, 11.65, 6.587, 11.906],
  [96.01, 10.89, 9.88, 12.413],
  [51.68, 10.64, 6.586, 12.666],
  [0, 0, 19, 31.666],
];

function Logo() {
  return (
    <Box role="img" aria-label="Roofstock S3 Disposition Manager" sx={{ position: "relative", width: 156, height: 45 }}>
      {logoPieces.map(([left, top, width, height], i) => (
        <Box
          key={i}
          component="img"
          src={asset(`logo-${i + 1}`)}
          alt=""
          sx={{ position: "absolute", left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` }}
        />
      ))}
      <Typography
        component="span"
        sx={{ position: "absolute", left: 54, top: 29, fontSize: 10, lineHeight: "16px", letterSpacing: 1, fontWeight: "fontWeightMedium", color: "earlier.logoText", whiteSpace: "nowrap" }}
      >
        DISPOSITION MGR
      </Typography>
      <Typography
        component="span"
        sx={{ position: "absolute", left: 112, top: 4, fontFamily: '"Proxima Nova Bold"', fontWeight: 700, fontSize: 18, lineHeight: "28px", letterSpacing: "0.36px", color: "common.white" }}
      >
        S3
      </Typography>
    </Box>
  );
}

function Items({ entries }: { entries: NavEntry[] }) {
  return entries.map((entry, i) =>
    entry === "divider" ? (
      <Box key={i} component="img" src={asset("nav-border")} alt="" sx={{ display: "block", width: "100%", height: 16 }} />
    ) : (
      <Box
        key={entry.label}
        sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", px: 3, py: 2, ...(entry.selected && { bgcolor: "earlier.navSelected" }) }}
      >
        <Typography variant="body1" sx={{ color: "common.white", fontWeight: entry.semibold ? "fontWeightMedium" : "fontWeightRegular" }}>
          {entry.label}
        </Typography>
        {entry.chevron && <Box component="img" src={asset("nav-chevron")} alt="" sx={{ width: 24, height: 24 }} />}
      </Box>
    ),
  );
}

export default function EarlierNav() {
  return (
    <Box sx={(t) => ({ width: t.custom.earlier.navWidth, flexShrink: 0, bgcolor: "earlier.navBg" })}>
      <Box sx={(t) => ({ position: "sticky", top: t.custom.earlier.bannerHeight, maxHeight: `calc(100vh - ${t.custom.earlier.bannerHeight}px)`, overflowY: "auto" })}>
        <Box sx={{ p: 3 }}>
          <Logo />
        </Box>
        <Items entries={navMain} />
        <Items entries={navFooter} />
      </Box>
    </Box>
  );
}
