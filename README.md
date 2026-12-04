# Headmates

Headmates is a desktop app for organizing system and member information. It is built with Electron, React, and Vite.

The app currently provides a member directory, local data storage, and a JSON export for the app's browser storage. System profile, activity, journal, and additional settings views are still in progress.

## Features

### Members

- Create named member entries
- Store optional pronouns, descriptions, and system roles
- Edit and remove existing members
- See the number of members in the directory
- Access a modal add/edit form from the members page

### Data

- Member data is saved automatically in the app's local storage
- Invalid or unreadable saved data is reported in the app instead of silently replacing it
- Settings includes a JSON export for all local storage entries

### Interface

- Desktop window built with Electron
- React-based navigation with separate System, Headmates, Activity, Journal, and Settings views
- Application menu hidden for a cleaner desktop interface
- Responsive Vite-powered renderer

## Technology

- [Electron](https://www.electronjs.org/) for the desktop shell
- [Electron Forge](https://www.electronforge.io/) for development and packaging
- [React](https://react.dev/) for the interface
- [Vite](https://vite.dev/) for the main and renderer builds
- [oxlint](https://oxc.rs/docs/guide/usage/linter.html) and [oxfmt](https://oxc.rs/docs/guide/usage/formatter.html) for linting and formatting

## Requirements

- Node.js with npm
- Platform-specific build tools may be required when packaging Linux distributions or native Windows installers

## Getting Started

Install dependencies:

```powershell
npm install
```

Start the app in development mode:

```powershell
npm start
```

Electron Forge starts Vite and opens the desktop window. Changes to the React renderer and source files are picked up by the development server.

## Available Scripts

| Command | Description |
| --- | --- |
| `npm start` | Start the app in development mode |
| `npm run package` | Package the app for the current platform |
| `npm run make` | Create platform-specific distributables |
| `npm run release` | Publish a release using Electron Forge |
| `npm run lint` | Check source files with oxlint and oxfmt |
| `npm run lint:fix` | Apply available lint fixes and formatting |

## Packaging

Create a packaged application:

```powershell
npm run package
```

Create installers or distributables:

```powershell
npm run make
```

Electron Forge is configured with these makers:

- Windows: Squirrel
- macOS: ZIP
- Linux: DEB and RPM

Some makers only produce output on a supported host platform.

## Data Storage

Members are stored in `localStorage` under the `members` key as a JSON array:

```json
[
  {
    "id": "unique-generated-id",
    "name": "Member name",
    "pronouns": "they/them",
    "details": "Optional notes",
    "roles": "host, protector"
  }
]
```

New IDs are generated with `crypto.randomUUID()`. Because this app uses browser local storage through Electron, the storage belongs to the app on the current device. It is not currently synced to a server or shared between devices.

Open **Settings**, then use **Export storage data** to download a JSON copy of all local storage entries. The export filename includes the export date.

## Project Structure

```text
.
|-- forge.config.mjs          Electron Forge and maker configuration
|-- index.html               Electron renderer entry document
|-- src/
|   |-- main.js              Electron main process
|   |-- renderer.jsx         React application entry point
|   |-- hooks/
|   |   `-- useMembers.js    Member state and localStorage persistence
|   |-- pages/
|   |   |-- Members.jsx      Member directory
|   |   |-- Profile.jsx      Placeholder system profile page
|   |   |-- Activity.jsx     Placeholder activity page
|   |   |-- Journal.jsx      Placeholder journal page
|   |   `-- Settings.jsx     Storage export settings
|   `-- *.css                App and component styles
|-- vite.main.config.mjs     Vite config for the Electron main process
`-- vite.renderer.config.mjs Vite config for the React renderer
```

## Roadmap

Planned and partially planned work includes:

- Editable system profile and terminology preferences
- Fonts, dark mode, accent colors, and additional settings
- Member icons, colors, banners, directory card sizes, and active/front tracking
- Member deletion confirmation and recently deleted members
- Read-only member sharing
- JSON import with selective data import
- Server synchronization
- Journal entry creation, editing, deletion, and member associations

## License

This project is licensed under the MIT License.