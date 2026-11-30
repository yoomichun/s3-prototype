"use client";

import Box from "@mui/material/Box";
import CheckCircleOutlined from "@mui/icons-material/CheckCircleOutlined";
import ErrorOutlineOutlined from "@mui/icons-material/ErrorOutlineOutlined";
import WarningAmberOutlined from "@mui/icons-material/WarningAmberOutlined";
import type { OfferStatus } from "@/data/offers";

// Every status except New gets a banner. Styles follow the Figma Alert component (nodes 89:18859 and 110:25982).
const banners: Record<Exclude<OfferStatus, "New">, { tone: "success" | "warning" | "error"; message: string }> = {
  "Seller Negotiated": { tone: "warning", message: "The Seller has Negotiated these Terms." },
  "Seller Accepted": { tone: "success", message: "The seller accepted this offer. It is moving to contract." },
  "Seller Declined": { tone: "error", message: "The seller declined this offer. This offer is closed." },
  "Buyer Declined": { tone: "error", message: "The buyer declined this offer. This offer is closed." },
};

const icons = { success: CheckCircleOutlined, warning: WarningAmberOutlined, error: ErrorOutlineOutlined };

export default function OfferStatusBanner({ status }: { status: OfferStatus }) {
  if (status === "New") return null;
  const { tone, message } = banners[status];
  const Icon = icons[tone];
  return (
    <Box sx={{ display: "flex", justifyContent: "center" }}>
      <Box
        role="status"
        sx={(t) => ({
          display: "inline-flex",
          alignItems: "center",
          gap: 1,
          px: 1.5,
          py: 1.75, // 8px banner padding plus 6px around the line, as in Figma
          borderRadius: "4px",
          bgcolor: t.palette[tone].light,
          ...t.typography.body2,
          color: "text.primary",
        })}
      >
        <Icon sx={(t) => ({ fontSize: 16, color: t.palette[tone].main })} />
        {message}
      </Box>
    </Box>
  );
}
