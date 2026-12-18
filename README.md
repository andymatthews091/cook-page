# Cook page

A simple cook mode page for an old iPad (iPadOS 16, Safari 16) that also works
on phones and computers. Plain HTML, CSS and JavaScript: no build step, no
libraries, no accounts.

- Opens to today's meal with one big **Start** button.
- **Before you start** screen: what to pull out, ingredients, timing, plates.
- **Cook mode**: one big step per screen, with its own heat, time and
  "done when" cue. Tap anywhere for the next step, swipe right to go back.
  It tries to keep the screen awake while you cook.
- **Suggest a change** opens a text with the recipe name filled in.

## Add a new week

Everything lives in `recipes.js`. Edit only that file:

1. Add new recipes to `recipes` (copy an existing one as a template).
   Ingredients are names only; each amount goes inside the step that uses it.
   Every cook step gets its own `temp`, `time` and `done`.
2. Replace the `week` list with the new week's days (`date` as YYYY-MM-DD).
3. Change `updated` to today's date and commit.

Keep this repo free of anything personal: no names, phone numbers, emails,
addresses or links to private files.

## Put it on the iPad Home Screen

Open the page in Safari, tap the Share button, then **Add to Home Screen**.
