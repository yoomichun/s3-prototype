import Box from "@mui/material/Box";
import ButtonBase, { type ButtonBaseProps } from "@mui/material/ButtonBase";
import type { LinkProps } from "next/link";
import { notesColors } from "./notesColors";

// `compactWidth` shrinks the pill on narrower windows, where it has to share a row with the offer action bar's buttons
type Props = Omit<ButtonBaseProps, "sx"> & {
  width: number;
  compactWidth?: number;
  active?: boolean;
  // Set when the pill is rendered as a link
  href?: LinkProps["href"] & string;
};

const compactQuery = "@media (max-width: 1259.95px)";

export default function FloatingPill({ width, compactWidth, active = false, children, ...buttonProps }: Props) {
  return (
    <Box sx={{ position: "relative", width, height: 50, ...(compactWidth && { [compactQuery]: { width: compactWidth } }) }}>
      {/* Soft pink blur behind the pill; this is the part that pulses. It is a sibling of the button so the button's fill covers it. */}
      <Box
        aria-hidden
        sx={{
          position: "absolute",
          inset: 0,
          borderRadius: "48px",
          bgcolor: notesColors.glow,
          filter: "blur(9.1px)",
          animation: "notesPillGlow 2.4s ease-in-out infinite",
          "@keyframes notesPillGlow": {
            "0%, 100%": { transform: "scale(1)", opacity: 1 },
            "50%": { transform: "scale(1.06)", opacity: 0.55 },
          },
          "@media (prefers-reduced-motion: reduce)": { animation: "none" },
        }}
      />
      <ButtonBase
        {...buttonProps}
        sx={(t) => ({
          position: "absolute",
          inset: 0,
          borderRadius: "48px",
          bgcolor: active ? notesColors.accent : notesColors.white,
          border: `1px solid ${active ? notesColors.white : notesColors.accent}`,
          color: active ? notesColors.white : notesColors.accent,
          fontFamily: t.typography.fontFamily,
          fontSize: 20,
          lineHeight: "32px",
          fontWeight: t.typography.fontWeightMedium,
          ...(compactWidth && { [compactQuery]: { fontSize: t.typography.body2.fontSize } }),
          "&:focus-visible": { outline: `2px solid ${notesColors.accent}`, outlineOffset: 3 },
        })}
      >
        {children}
      </ButtonBase>
    </Box>
  );
}
