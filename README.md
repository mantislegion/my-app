# Headmates

Headmates is a desktop application for organizing information about a plural system and its members. It is built with Electron, React, and Vite.

## Overview

Headmates provides a simple local workspace for:

- Creating and organizing system member profiles
- Recording names, pronouns, descriptions, and roles
- Customizing member avatars and directory card sizes
- Adding and viewing journal entries
- Choosing custom terms for "member" and "system"
- Adjusting text size, dark mode, and high-contrast settings
- Exporting stored app data as JSON

Data is stored locally with browser local storage. It is not currently synced or shared through a server.

## Current Features

Members

- Add, edit, view, and remove member profiles
- Assign pronouns, notes, roles, and avatar colors
- View member counts and adjust cards per row
- Load and save member data with local storage

Journal

- Add new journal entries
- View recent entries with titles and timestamps

Settings

- Customize the terminology used throughout the app
- Adjust global font size
- Enable dark mode or high contrast
- Export all local storage data as a JSON file

System and Activity pages are present but remain in an early or placeholder state.

## Getting Started

Requirements:

- Node.js
- npm

Install dependencies:

```
npm install
```

Start the app in development mode:

```
npm start
```

## Commands

- npm start: start the app in development mode
- npm run package: package the app for the current platform
- npm run make: create platform-specific distributables
- npm run release: publish a release with Electron Forge
- npm run lint: run lint and formatting checks
- npm run lint:fix: apply available lint fixes and formatting

## Planned Work

The main upcoming features are:

- Editable system profiles and additional appearance options
- Journal editing, deletion, and member associations
- Member deletion confirmation, recovery, archiving, and activity details
- Fronting and active-member tracking
- JSON import and compatibility with other plural applications
- Server synchronization and read-only member sharing

## License

MIT
