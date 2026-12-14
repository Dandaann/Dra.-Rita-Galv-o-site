## Project rules
- Practice-area content lives in src/lib/areas.ts and drives /areas and /areas/$slug — one source for nav cards and pages.
- Contact form inserts from the browser into contact_submissions under an anon insert-only RLS policy — no reads exposed to visitors.
- The contact insert policy whitelists area titles from src/lib/areas.ts — renaming or adding an area needs a policy migration.
