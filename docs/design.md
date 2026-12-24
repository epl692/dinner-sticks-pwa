# Look and interaction notes

Behaviour is specified in [`dinner-sticks-pwa-design.md`](../dinner-sticks-pwa-design.md). This
file records how it looks and what assistive technology and automated agents can rely on.

## Look

A glass jar on a kitchen table. Meal ideas are popsicle sticks with paint-dipped ends.

- The jar and sticks carry the personality; everything around them stays plain.
- Paint colours are decoration (derived from the stick id). No state is shown by colour alone.
- Lettering: Shantell Sans for stick names and headings, Atkinson Hyperlegible Next (designed for
  low vision) for everything else. Both are self-hosted so they work offline.
- Tokens are in `src/presentation/theme/tokens.css`; light and dark follow the device.
- Motion only answers a tap (jar shake, stick lift, sticks dealt) and is off under
  `prefers-reduced-motion`. No action waits for an animation.

## Contract for assistive technology and agents

Operate the app by role and accessible name; the names in §8 of the spec are stable.

| Need                 | Where to look                                                    |
| -------------------- | ---------------------------------------------------------------- |
| Which screen is this | `document.title`, the `h1`, and `main[data-screen]`              |
| Which meal is which  | `[data-stick-id]` on each stick (`[data-pool-id]` on each pool)  |
| Outcome of a pick    | the polite live region on Home: "Tonight's pick: …"              |
| Outcome of a discard | the polite live region on the draw screen: "Put back …. Drew …." |
| This week's plan     | the list labelled by the "This week's sticks" heading            |

The jar drawing is `aria-hidden`: it never holds information that isn't also in text.
There are no URLs for screens (a non-goal), so navigation moves focus to the new `h1`.
