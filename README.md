# ACG Merchandise Collector

[English](README.md) | [繁體中文](README.zh-TW.md)

[![Latest release](https://img.shields.io/github/v/release/fuyo1622/acg_app?display_name=tag&sort=semver)](https://github.com/fuyo1622/acg_app/releases/latest)
[![CI](https://github.com/fuyo1622/acg_app/actions/workflows/ci.yml/badge.svg)](https://github.com/fuyo1622/acg_app/actions/workflows/ci.yml)

A local-first Progressive Web App (PWA) for cataloging Anime, Comic, and Gaming merchandise.

Live app: [https://acg-app-steel.vercel.app/](https://acg-app-steel.vercel.app/)

## Features

- Store collection data and photos locally with IndexedDB.
- Add, edit, delete, search, and filter merchandise records, and swipe between them on their
  pages in the list's order.
- Manage the lists of types, series, and characters: add, rename (or merge), delete, drag
  into order, or sort by name. Filters and forms follow that order.
- Import an album: choose up to 100 photos, in one or more rounds, merge the photos of
  the same item, and fill in the series, character, and type later. Items still missing them are marked
  Needs details and can be listed on their own.
- Keep a separate wishlist of merchandise you want, with shop links, prices, order
  deadlines, and priorities. Import several screenshots at once and fill in details later,
  and move an entry into the collection when it arrives.
- Keep up to 10 photos per item or entry, capture or select them, and compress large
  images before storage.
- Export the collection and wishlist to a backup, ZIP archives with the photos inside,
  and restore it later. A large backup comes in files of about 200 MB (100 MB on iPhone
  and iPad, and smaller still when the share sheet cannot take one), with photos over
  500 KB made smaller, so a phone can save it; restore it by choosing all of its files at
  once. A backup that stops part way, for example on a full phone, can be continued from
  its next file later. Backups from earlier versions (JSON) still import.
- Install from Android Chrome or iOS Safari and reopen the cached app shell offline.
- Switch between Traditional Chinese, English, and Japanese.

## Install

### Android Chrome

1. Open the [production app](https://acg-app-steel.vercel.app/) in Chrome.
2. Open the Chrome menu.
3. Choose **Install app** or **Add to Home screen**.
4. Launch **ACG** from the home screen or app drawer.

### iPhone / iPad Safari

1. Open the [production app](https://acg-app-steel.vercel.app/) in Safari.
2. Tap **Share**.
3. Choose **Add to Home Screen**, then **Add**.
4. Launch **ACG** from the home screen.

Open the app online once before testing offline mode. Collection and wishlist data belong to the browser and domain where they were created; export a backup before clearing site data, changing devices, or switching production domains.

## Updates, browser storage, and backups

- Collection and wishlist data, photos included, remain in IndexedDB across normal app,
  cache, and service-worker updates when the same domain, device, browser, and browser
  profile are used.
- A normal app release does not require exporting or re-importing a backup. Tested database
  migrations preserve data when the schema changes.
- A backup is for recovery, not an update mechanism. Export periodically and before
  clearing site data, changing device, browser, or production domain, or installing a
  major release.
- **Protect local data** requests persistent browser storage and can reduce automatic
  eviction, but it cannot protect against manual deletion, device damage, or loss.
- Backup files may contain your collection and wishlist, including notes, shop links,
  prices, and photos. Store them privately outside the browser.

## Development

Requirements: Node.js 22.12–24 and npm.

```bash
npm install
npm run dev
```

Useful checks:

```bash
npm run check
npm run test:e2e
npm run verify:release
npm run audit
```

`npm run check` runs ESLint, the Vitest suite, and the production build.
`npm run test:e2e` builds the app and runs the Chromium and WebKit end-to-end suites. On the first run,
install its browsers with `npx playwright install chromium webkit`.

## Versioning and releases

- The canonical App version is the `version` field in `package.json`; the build displays
  it automatically in the App footer.
- Releases follow semantic versioning: patch for compatible fixes, minor for compatible
  features, and major for incompatible changes.
- The footer version links to its matching GitHub Release. GitHub's latest-release badge
  above updates automatically.
- Maintainers should follow the release steps in [CONTRIBUTING.md](CONTRIBUTING.md).

## Architecture and limitations

- React 19, Vite, React Router, Dexie, and `vite-plugin-pwa`.
- IndexedDB database `acg-merch-db` currently uses schema version 5, which keeps the
  collection and the wishlist in separate tables, stores each record's photos as a list,
  cover first, and keeps the saved order of types, series, and characters in a third
  table. The canonical value is
  `DB_SCHEMA_VERSION` in `src/services/db.js`; every schema change must add a tested
  Dexie migration and increment that value.
- List cards show small copies of the photos, kept in a separate `acg-thumbnails` IndexedDB
  database; until a photo's copy is made, its card shows the photo itself. The database is a
  cache that can always be rebuilt, so backups leave it out.
- No account, backend, cloud sync, or server-side copy of collection or wishlist data.
- Backup format 6 is a set of parts: ZIP archives that each hold whole records, their
  photos, and a `backup.json` naming the backup and the part. The last part gives the
  number of parts and records, so a restore refuses an incomplete set and names the
  missing parts, and it holds the order of the lists (`terms`). Photos are compressed to
  WebP, or to JPEG where the browser cannot make WebP, as Safari cannot.
- Backup import replaces the current collection and wishlist after confirmation and
  saves a safety backup first when either is not empty. A backup made before version
  0.4.0 holds only the collection, so importing it keeps the current wishlist. Backups
  from versions with one photo per record still restore.
- Browser storage policies can remove local data; keep exported backups.

## Browser support

- Core features: the current and previous major releases of Chrome, Edge, Firefox, and
  Safari.
- Collection, wishlist, backup, and accessibility flows are continuously tested in
  Chromium and WebKit. Offline startup from the service-worker cache is tested in Chromium, because
  Playwright's WebKit cannot emulate it. iPhone and iPad installation depends on
  Safari's **Add to Home Screen** behavior.
- Persistent-storage permission and quota estimates are browser decisions; denial does
  not prevent normal use, but regular exports remain necessary.
- Private browsing and embedded in-app browsers are not supported for long-term storage.

## Support and feedback

Use the bilingual [feedback form](https://tally.so/r/KYNy7M) for usage questions,
bug reports, or feature suggestions. No GitHub account is required. GitHub users may
also open a [GitHub issue](https://github.com/fuyo1622/acg_app/issues).

Do not upload backup files, private collection photos, passwords, or other sensitive
data. Report security vulnerabilities through the process in [SECURITY.md](SECURITY.md),
not through the public form or a public issue.

## Project information

See [support](SUPPORT.md), [changelog](CHANGELOG.md), [contributing](CONTRIBUTING.md),
[code of conduct](CODE_OF_CONDUCT.md), [privacy](PRIVACY.md), [security](SECURITY.md),
[asset provenance](ASSETS.md), and [third-party notices](THIRD_PARTY_NOTICES.md).

## License

Released under the [MIT License](LICENSE).
