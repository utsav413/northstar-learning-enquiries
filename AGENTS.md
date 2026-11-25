<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules

- The site is one long page at `/` with in-page section anchors; add a section as a component in `src/components/site/` and mount it in `src/routes/index.tsx`. Why: the brief asks for nav links and buttons that scroll to sections.
- All copy, figures, contact details and option lists live in `src/lib/site-data.ts` and `src/lib/enquiry.ts`; components never hardcode them. Why: the content is sample content meant to be swapped in one place.
- The enquiry form is front-end only; validation lives in `validateEnquiry` (tested in `src/test/enquiry.test.ts`) and nothing is sent. Why: the brief forbids pretending to submit to a backend.
- Colours, fonts, shadows and custom utilities (`container-site`, `eyebrow`, `reveal`) are defined in `src/styles.css`; button looks are variants in `src/components/ui/button.tsx`. Why: keeps the brand consistent and avoids ad hoc colour classes.
