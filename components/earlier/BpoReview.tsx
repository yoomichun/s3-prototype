"use client";

import Image from "next/image";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Typography from "@mui/material/Typography";
import { arvTotal, arvWork, asIsWork, compColumns, compRows, feedback, general, valuation, workNotes } from "@/data/earlierChat";

const asset = (name: string) => `/assets/earlier/${name}.svg`;
const bold = { fontFamily: '"Proxima Nova Bold"', fontWeight: 700, lineHeight: "normal" } as const;
const labelSx = { width: 168, flexShrink: 0, color: "text.secondary" } as const;

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Box component="section" sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4" component="h2" sx={{ lineHeight: "28px", color: "text.secondary" }}>
        {title}
      </Typography>
      {children}
    </Box>
  );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box sx={{ display: "flex", alignItems: "flex-start", gap: 3 }}>
      <Typography variant="body2" sx={labelSx}>
        {label}
      </Typography>
      <Box sx={{ flex: 1, minWidth: 0, typography: "body2" }}>{children}</Box>
    </Box>
  );
}

const Rows = ({ rows }: { rows: string[][] }) => (
  <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
    {rows.map(([label, value]) => (
      <Row key={label} label={label}>
        {value}
      </Row>
    ))}
  </Box>
);

function StatusChip({ status }: { status: string }) {
  return (
    <Box sx={{ display: "inline-flex", alignItems: "center", gap: 1, px: 1, py: 0.5, borderRadius: "24px", bgcolor: "slate.100", typography: "caption" }}>
      <Box component="img" src={asset(status === "Sold" ? "dot-sold" : "dot-listing")} alt="" sx={{ width: 8, height: 8 }} />
      {status}
    </Box>
  );
}

function CompsTable() {
  return (
    <Box>
      <Box sx={{ overflowX: "auto" }}>
        <Box
          component="table"
          sx={(t) => ({
            width: "100%",
            minWidth: 824,
            tableLayout: "fixed",
            borderCollapse: "collapse",
            ...t.typography.body2,
            "& th, & td": { height: 50, px: 2, py: 0, textAlign: "left", whiteSpace: "nowrap", borderBottom: `1px solid ${t.palette.divider}` },
            "& th": { fontWeight: t.typography.fontWeightMedium, borderTop: `1px solid ${t.palette.divider}` },
          })}
        >
          <colgroup>
            {compColumns.map((column) => (
              <col key={column.label} style={{ width: column.width }} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {compColumns.map((column) => (
                <th key={column.label} scope="col">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {compRows.map((row, r) => (
              <tr key={r}>
                {row.map((value, c) => (
                  // Numbers are right aligned; the subject row's dashes stay left aligned, as in Figma
                  <Box component="td" key={c} sx={{ "&&": { textAlign: compColumns[c].numeric && value !== "-" ? "right" : "left" } }}>
                    {value === "Sold" || value === "Listing" ? <StatusChip status={value} /> : value}
                  </Box>
                ))}
              </tr>
            ))}
          </tbody>
        </Box>
      </Box>
      {/* Static scroll indicator drawn in the design */}
      <Box aria-hidden sx={{ width: "51.7%", height: 10, bgcolor: "slate.500" }} />
    </Box>
  );
}

export default function BpoReview() {
  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2, px: 3, pt: 3, pb: 8 }}>
      <Box sx={{ display: "flex", gap: 1, py: 1, typography: "body2", lineHeight: "normal", color: "text.secondary" }}>
        <span>Dashboard</span>
        <span>/</span>
        <span>...</span>
        <span>/</span>
        <Box component="span" sx={{ color: "primary.main" }}>
          Review BPO
        </Box>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2, px: 3, py: 2 }}>
        <Box sx={{ pb: 2 }}>
          <Box sx={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 2, pb: 2, borderBottom: 1, borderColor: "divider" }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2, alignItems: "flex-start" }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, typography: "caption", lineHeight: "normal", color: "primary.main" }}>
                <Box component="img" src={asset("back-chevron")} alt="" sx={{ width: 16, height: 16 }} />
                Back
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: 2, overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Image src="/assets/earlier/property.png" alt="" width={97} height={58} style={{ flexShrink: 0, maxWidth: "none", objectFit: "cover" }} />
                </Box>
                <Typography component="h1" sx={{ ...bold, fontSize: 20 }}>
                  3819 Shane Ct.{" "}
                  <Box component="span" sx={(t) => ({ fontFamily: t.typography.fontFamily, fontWeight: t.typography.fontWeightRegular })}>
                    Ellenwood, GA 30294
                  </Box>
                </Typography>
              </Box>
            </Box>
            <Box sx={{ display: "flex" }}>
              {["Images", "Open BPO"].map((label) => (
                <Box
                  key={label}
                  sx={{ display: "flex", alignItems: "center", height: 32, px: 2, typography: "caption", fontWeight: "fontWeightMedium", lineHeight: "normal", color: label === "Images" ? "primary.main" : "slate.400" }}
                >
                  {label}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>

        <Typography component="h2" sx={{ ...bold, fontSize: 24 }}>
          Review Broker Price Opinion
        </Typography>

        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, px: 3, py: 2, border: 1, borderColor: "divider", borderRadius: 2 }}>
          <Section title="General">
            <Rows rows={general} />
          </Section>
          <Divider />
          <Section title="Comps">
            <CompsTable />
          </Section>
          <Divider />
          <Section title="Valuation">
            <Rows rows={valuation} />
          </Section>
          <Divider />
          <Section title="Make Ready Work">
            <Row label="Recommended As-is Work">
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {asIsWork.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </Box>
            </Row>
            <Row label="Recommended ARV Work">
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                {arvWork.map(([item, cost]) => (
                  <Box key={item} sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
                    <span>{item}</span>
                    <span>{cost}</span>
                  </Box>
                ))}
              </Box>
            </Row>
            <Box sx={{ display: "flex", justifyContent: "flex-end", gap: 1, typography: "body2" }}>
              <Box component="span" sx={{ width: 200, color: "text.secondary" }}>
                Total Estimated Cost
              </Box>
              <span>{arvTotal}</span>
            </Box>
            <Rows rows={workNotes} />
          </Section>
          <Divider />
          <Section title="Agent Feedback">
            <Rows rows={feedback} />
          </Section>
        </Box>
      </Box>
    </Box>
  );
}
