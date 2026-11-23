## Project rules
- Profile content, certificates and social links live in `src/lib/profile.ts`; page sections in `src/components/site/` read from it so copy changes stay in one place.
- The site is Arabic RTL (`dir="rtl"` on `<html>`); use logical spacing (`text-start`, `ms-/me-`) or verify physical `left/right` in both layouts.
