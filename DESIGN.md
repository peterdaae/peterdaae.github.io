# Design brief

One page that a busy reader can skim in under a minute: who Peter is, the best projects, how to get in touch.

## References

Found with awwwards-mcp and studied in a browser on 2027-01-01. Ideas are borrowed. Code, text, fonts and artwork are not.

| Site | What is borrowed |
|---|---|
| [Jon C. Phillips](https://joncphillips.com) | centred intro sentence, sideways row of project cards |
| [Leonardo Pereira](https://www.leonardopereira.com) | picture made of dots that reacts to the pointer, light and dark mode |
| [Quynh Cao](https://quynh.moe) | live local time |
| [Elmarie Woods](https://www.elmariedesigns.com) | plain list of places worked |
| [Levon Gavalian](https://gavalian.com) | large project tiles, text that fills in while scrolling, motion switch |

## Decisions

- **Colour:** Apple style. White `#FFFFFF`, light grey `#F5F5F7`, near black `#1D1D1F`, blue `#0071E3`. Dark mode uses black and `#1D1D1F`. Strong colour is only used in the project tiles.
- **Type:** the system font on Apple devices (San Francisco), Inter everywhere else.
- **Own idea:** Bryggen and the mountains in Bergen, drawn with dots.
- **Order:** intro, three selected projects, other projects, about, contact.
- **Projects:** the drawings are illustrations, not screenshots. Replace them with real screenshots when there are some.
- **Motion:** dots, scroll text and hover only. The motion switch follows the system setting until the visitor changes it.
- **Access:** WCAG AA contrast, visible keyboard focus, skip link, works from 320 px.
- **Limits:** React and plain CSS, no new packages. Only facts Peter has confirmed.
