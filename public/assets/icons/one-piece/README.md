# One Piece dock icons

`dock-sheet.png` is the original concept image approved in this chat. It was generated with the built-in image generation tool and is copied here without changing its pixels.

The portfolio displays the six icon regions using CSS backgrounds. The title and labels in the concept sheet are outside those regions. The browser shares the same image across all icons.

## Change an icon

Open `src/data/app-icons.js` in the project root. Each entry is named for its app: `welcome`, `about`, `learning`, `contact`, `terminal`, or `desktop`.

- To adjust the displayed part of the concept sheet, edit that entry's `crop` coordinates.
- To replace one app's artwork independently, save a square image in this folder, set that entry's `image` to `assets/icons/one-piece/your-file.png`, and remove `crop`. The component will render your image normally.
- Edit `src/components/app-icons.css` for icon edges and shadows. Dock sizes are in `src/os-polish.css`.

## Generation brief

A coordinated six-icon One Piece concept sheet for Abhishek's OS-style student portfolio: a straw hat for Welcome, chibi Luffy for About me, Robin reading for Learning, a Den Den Mushi for Contact, Franky with a command symbol for Terminal, and the Thousand Sunny for Show desktop. Colourful rounded app tiles, crisp anime artwork, consistent sculpted depth, a dark backdrop, and separate readable labels.
