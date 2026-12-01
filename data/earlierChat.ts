// Static content of the original chat drawer screen, copied from Figma node 138:23116.
export type NavEntry = { label: string; selected?: boolean; semibold?: boolean; chevron?: boolean } | "divider";

export const navMain: NavEntry[] = [
  { label: "Dashboard", selected: true, semibold: true },
  { label: "Seller Tasks", chevron: true },
  { label: "Agent Tasks", chevron: true },
  { label: "Offers" },
  { label: "Market Activity" },
  "divider",
  { label: "Upload Documents" },
  { label: "Other Tasks", semibold: true },
  "divider",
];

export const navFooter: NavEntry[] = [{ label: "View as", chevron: true }, { label: "Setting" }, { label: "Log Out" }];

export const comments = [
  {
    date: "11/11/23",
    time: "9:01 AM",
    name: "Miguel Marquez",
    role: "Disposition Manager",
    text: "After extensive repair, I agree with Agent\u2019s suggested List Price.",
  },
  {
    date: "11/09/23",
    time: "7:23 AM",
    name: "Billy Bob",
    role: "Agent",
    text: "BPO was QA\u2019ed and sound, property needs at minimum janitorial services, lawn care and trash out.",
  },
];

export const general = [
  ["Agent Name", "John Green"],
  ["Broker Name", "XYZ Realty"],
  ["BPO Date", "10/06/2022"],
  ["Address", "152 Mesquite Avenue, Victorville,CA,92688"],
];

// Address takes the remaining width; the other widths come from the Figma columns.
export const compColumns: { label: string; width?: number; numeric?: boolean }[] = [
  { label: "Address" },
  { label: "Status", width: 95 },
  { label: "Price", width: 94, numeric: true },
  { label: "Date", width: 83 },
  { label: "DOM", width: 65, numeric: true },
  { label: "Year", width: 62 },
  { label: "Bed", width: 58, numeric: true },
  { label: "Bath", width: 62, numeric: true },
  { label: "Sqft", width: 64, numeric: true },
  { label: "Adjusted", width: 94, numeric: true },
];

const comp = (status: "Sold" | "Listing") => ["3819 Shane Ct.", status, "$456,000", "12/31/22", "10", "1988", "3", "2", "2,145", "$456,000"];

export const compRows = [
  ["3819 Shane Ct.", "Subject", "-", "-", "-", "-", "3", "2", "2,145", "-"],
  comp("Sold"),
  comp("Sold"),
  comp("Sold"),
  comp("Listing"),
  comp("Listing"),
];

export const valuation = [
  ["As-is Value", "$456,000"],
  ["As-is Suggested Listing Price", "$ 480,000"],
  ["After Repair Value", "$478,000"],
  ["ARV Suggested List Price", "$488,000"],
];

export const asIsWork = ["1. Lawn Care", "2. Cleaning", "3. Lorem ipsum dolor sit amet, consectetur adipiscing elit"];

export const arvWork = [
  ["1. Fix broken windows in the living room", "$1,350"],
  ["2. Water leaking in the master bathroom", "$510"],
  ["3. Lorem ipsum dolor sit amet, consectetur adipiscing elit", "$510"],
];

export const arvTotal = "$2,230";

const curbAppeal =
  "Immaculate Single Story Home located in the Heart of Corona. This home has tons of curb appeal with a well manicured lawn and a long driveway.";

export const workNotes = [
  ["Make Ready & Repair Work Commentary", curbAppeal],
  ["General Notes", curbAppeal],
];

export const feedback = [
  ["Picture Link", "https://roofstock.com"],
  ["Neighborhood", curbAppeal],
  [
    "Market Conditions",
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
  ],
  ["Recommended Go To Market Strategy", "-"],
];
