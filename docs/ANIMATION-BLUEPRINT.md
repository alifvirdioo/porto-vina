# Animation Blueprint

Theme metaphor: **newsroom → broadcast → publication**. The PDF is about communication, journalism and media, so each section borrows one gesture from that world. Every section uses a different entrance, but all share one easing curve (`cubic-bezier(0.22, 1, 0.36, 1)`), one accent (mauve `#836166`), and short durations.

| Section | Metaphor | Entrance and interaction | Component |
|---|---|---|---|
| Navbar | PDF pill navigation | Active pill slides between items (`layoutId`). Mauve reading-progress "ink" bar on top. Mobile menu drops in. | `sections/Navbar.tsx` |
| Hero | Front page going to press | "PORTFOLIO" letters stamp in one by one (spring, slight tilt). Year types in with a cursor. The cut-out portrait rises in front of the headline, as on the PDF cover. Breaking-news ticker loops below (pauses on hover). Light parallax on scroll. | `sections/Hero.tsx` |
| About | The lede paragraph | Paragraph is uncovered left-to-right like a fresh print run (`clip-path`). Drop cap. Key-fact numbers count up. Grey blob behind the portrait morphs slowly. | `sections/About.tsx`, `ui/CountUp.tsx` |
| Role Fit | Desk assignments | Cards rise in a stagger. On hover a card inverts to black and a mauve rule draws across the top. | `sections/RoleFit.tsx` |
| Education | Byline | Heading rule draws in. The thesis title gets a highlighter-marker sweep. Photos drop in as tilted prints and straighten on hover. | `sections/Education.tsx` |
| Skills | Press tags | Skill pills are "stamped" in (oversized and tilted, then settle). Software chips float gently. Hover inverts a pill. | `sections/Skills.tsx` |
| Experience | Breaking news / field report | Timeline rule grows as you scroll. "Reporting" badge pulses. Keywords get marker highlights. Coverage photos fall onto the desk as clippings; click to zoom (shared-layout lightbox). | `sections/Experience.tsx`, `ui/Lightbox.tsx` |
| College Activity | On air / Instagram Live | Channel tabs with a sliding indicator. Content slides between channels. Posters play inside a phone frame with story progress bars (tap left/right, pause). "On Air" sign glows. | `sections/Activities.tsx` |
| Projects | Feature stories | Cards rise in; images zoom slowly on hover. The podcast card has an animated audio waveform. | `sections/Projects.tsx` |
| Publications | Printed paper | Journal pages unfold from the top (`rotateX`). Arrow on "Read the article" nudges on hover. | `sections/Projects.tsx` |
| Certificates | Press credentials | Cards flip in (`rotateY`) with a lanyard slot. Click zooms the certificate open from its card. | `sections/Certificates.tsx` |
| Contact | Sign-off | "THANK YOU" letters rise in mauve. "Let's Connect" is revealed like a pen stroke. Stars twinkle. Contact buttons are magnetic. | `sections/Contact.tsx` |

## Performance and accessibility rules

- Only `transform`, `opacity` and `clip-path` are animated, so the browser can use the GPU (60 fps target).
- Scroll entrances use `whileInView` with `once: true`: each plays one time, then the content stays static.
- No scroll-jacking. Navigation uses native anchors with smooth scroll and `scroll-margin-top`.
- `prefers-reduced-motion: reduce` is honoured three ways:
  - `<MotionConfig reducedMotion="user">` turns off transform animations in every motion component.
  - CSS stops the ticker, blob, pulses, waveform and twinkles.
  - The story viewer stops auto-advancing; counters show final values.
- `usePrefersReducedMotion` reads the setting in a hydration-safe way (no server/client markup mismatch).
- Elements that start fully clipped are observed through an unclipped wrapper, because a fully clipped element never reports as visible.
- Lightbox: Esc closes it, focus moves to the close button and returns afterwards, body scroll is locked while it is open.
