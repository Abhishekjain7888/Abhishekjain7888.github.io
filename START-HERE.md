# Your portfolio project

This folder contains the complete React source, images, editable icon files, dependency versions, tests and earlier designs. Open **photfolio** in VS Code using **File → Open Folder**, or open **photfolio.code-workspace**.

Website: [byabhishek.me](https://byabhishek.me/). Source: [GitHub](https://github.com/Abhishekjain7888/Abhishekjain7888.github.io). See [DEPLOYMENT.md](DEPLOYMENT.md) to publish future edits. Saving files updates only your local preview; pushing a commit to `main` publishes it after the checks pass.

## Run it locally

Install Node.js 22.12 or newer. Open VS Code's terminal in this folder:

```sh
npm ci
npm run dev
```

`npm ci` installs the exact dependency versions in `package-lock.json`. Run it when setting up a fresh copy; it is not needed before every edit. Dependencies are already installed in this copy.

- Desktop: http://127.0.0.1:4180/
- Phone-sized preview: http://127.0.0.1:4180/phone-preview.html

Save a source file to see the preview update. Stop the server with **Ctrl+C**. If that port is occupied, run `npm run dev -- --port 4182` and open the same pages on port 4182.

You can also use **Terminal → Run Task** in VS Code: install dependencies, start the preview, run tests, build, or preview the build.

## Folder map

```text
photfolio/
├── src/
│   ├── data/              Personal content, app list, icons and wallpaper
│   ├── components/        Editable React interface and component styles
│   ├── state/             Window behaviour and clock logic
│   ├── App.jsx            Desktop, menu bar, dock and app search
│   ├── styles.css         Main colours, typography and layout
│   └── os-polish.css      Final desktop and phone layout refinements
├── public/
│   ├── assets/            Logo, wallpaper and app artwork
│   ├── icon-demos/        Earlier editable icon designs
│   └── phone-preview.html Phone preview frame
├── tests/                 Existing behaviour checks
├── scripts/               Icon demo generator
├── archive/               Earlier designs and removed widgets
├── .vscode/               Portable VS Code tasks
├── package.json           Commands and dependency requirements
├── package-lock.json      Exact dependency versions for rebuilding
├── vite.config.js         Local server and build configuration
├── index.html             Browser title and description
├── README.md              Detailed editing and behaviour guide
└── dist/                  Generated production site; rebuilt from source
```

## Common edits

| What you want to change | Open this file |
| --- | --- |
| Your name, introduction, education, skills or courses | `src/data/profile.js` |
| App names, order or search shortcuts | `src/data/apps.js` |
| One app's dock icon | `src/data/app-icons.js` |
| Logo | Replace `public/assets/aj-logo.gif`, or change `logo` in `src/data/profile.js` |
| Wallpaper | `src/data/wallpapers.js` and `public/assets/wallpapers/` |
| Background, colours or fonts | `src/styles.css` |
| Dock sizing or phone layout | `src/os-polish.css` |
| Clock appearance | `src/components/desktop-clock.css` |
| Education / Skills / Certificates tabs | `src/components/Learning.jsx` and `src/components/learning.css` |
| Content inside portfolio apps | `src/components/PortfolioApps.jsx` |
| Contact form | `src/components/Contact.jsx` and `src/components/contact.css` |
| Window controls and resizing | `src/components/Window.jsx` and `src/state/windows.js` |

The current One Piece icons use the approved image in `public/assets/icons/one-piece/dock-sheet.png`. To replace an individual icon, put your own square image in that folder and replace its entry in `src/data/app-icons.js`. For example:

```js
about: { image: 'assets/icons/one-piece/my-about-icon.png' },
```

Leave out `crop` when using a standalone icon. The other icons will keep their existing artwork.

Edit the source in `src/` and assets in `public/`. `dist/` is regenerated each time you build, so edits made there will be overwritten. Archived versions are reference copies; the active website uses `src/`.

## Rebuild and check

```sh
npm test
npm run build
npm run preview
```

The build is written to `dist/`. Preview it at http://127.0.0.1:4181/. These commands do not publish anything.

## Move, back up or start again

Copy this whole folder, or zip it. You may leave out `node_modules/` and `dist/` to make a smaller backup: `npm ci` restores dependencies and `npm run build` recreates the production files. Keep `src/`, `public/`, the package files, configuration, tests and documentation. Keep `archive/` if you want the older designs too.

This project runs independently of AJ Studio. Fonts use Google Fonts when online and local fallback fonts otherwise. The contact form currently previews messages only; Gmail delivery has not been connected.
