// Shared Tailwind class names for the Admin, Trainer and Member portals.
// They copy the dark "Premium Dark Fitness" look of the homepage and login page,
// so every portal page looks the same without repeating long class strings.

// A dark card (same colours as the homepage feature cards)
export const CARD_STYLE = "rounded-2xl bg-gym-card py-6 shadow-xl ring-white/12";

// Text inputs (same look as the login form fields)
export const INPUT_STYLE =
  "h-11 rounded-xl border-white/12 bg-gym-charcoal text-white placeholder:text-gym-muted/70 focus-visible:border-gym-red focus-visible:ring-gym-red/30";

// Dropdowns (<select>) styled to match the inputs
export const SELECT_STYLE =
  "h-11 w-full rounded-xl border border-white/12 bg-gym-charcoal px-3 text-sm text-white outline-none focus-visible:border-gym-red focus-visible:ring-3 focus-visible:ring-gym-red/30";

// Main red button (same as the homepage "Login" button)
export const BUTTON_STYLE =
  "h-11 rounded-xl bg-gym-red font-semibold text-white hover:bg-gym-red-light";

// Red error box and green success box shown under a form
export const ERROR_STYLE =
  "rounded-xl border border-gym-red/40 bg-gym-red/10 px-4 py-3 text-sm font-medium text-red-200";
export const SUCCESS_STYLE =
  "rounded-xl border border-green-500/40 bg-green-500/10 px-4 py-3 text-sm font-medium text-green-300";

// Small square icon box (same as the homepage feature icons)
export const ICON_BOX_STYLE =
  "flex size-10 shrink-0 items-center justify-center rounded-xl bg-gym-red/10 text-gym-red";
