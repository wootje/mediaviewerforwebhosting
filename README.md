# MediaViewer 2.1.0 Lite

A compact, self-hosted PHP media browser for large collections of photos and videos. Place it in any directory on your web server: the directory containing `index.php` and `index.html` automatically becomes the media root. No database, external libraries, background jobs or writable cache directory are needed.

**Version:** 2.1.0 Lite · **Interface:** English, Nederlands, Español, Deutsch, Français, 简体中文 · **Runtime:** PHP 8.1+ with Fileinfo

[ Nederlandse documentatie ](docs/README.nl.md) · [Release notes](CHANGELOG.md) · [Security notes](SECURITY.md)

![Light desktop layout](docs/images/desktop-light.png)

*Interface preview from version 2.0 Lite with demo data. The language selector is new in 2.1.0.*

## Features

- Compact three-panel folder, file and media layout; responsive mobile layout.
- Portable installation in the web root or any subdirectory.
- Browse only the current directory; no recursive scans or indexing jobs.
- Natural name sorting, search within the current folder, image/video filters and 50/100/200 entries per page, all in the browser.
- In-memory folder cache (60 seconds, up to 12 folders and 50,000 entries total); manual refresh.
- On-demand file size and modification date; selected media only.
- Image preview, large view, previous/next, four-second photo slideshow and keyboard controls.
- Native HTML video controls, metadata preload, HTTP byte ranges and ETag revalidation.
- Six interface languages, with English as the default. The browser remembers your choice.
- Light and dark themes; preference stored locally.
- Path containment, hidden-file and symbolic-link rejection, extension and MIME checks on the PHP media endpoint.

## Interface previews

| Dark theme | Video player |
| --- | --- |
| ![Dark desktop layout](docs/images/desktop-dark.png) | ![Video controls layout](docs/images/video-player.png) |

| Mobile | Large view |
| --- | --- |
| <img src="docs/images/mobile.png" alt="Mobile layout" width="260"> | ![Large image view](docs/images/large-view.png) |

These five offline previews show the compact layout from version 2.0 Lite.

## Requirements

| Component | Requirement |
| --- | --- |
| PHP | 8.1 or later; original tests used 8.4 |
| PHP Fileinfo | Required |
| Web server | PHP-capable web server, e.g. Apache, LiteSpeed or Nginx with PHP |
| Browser | Modern browser with JavaScript and media codec support |
| Database / cron / FFmpeg / GD / Imagick | Not required |

PHP 8.5 is intended to be compatible, but has not been separately tested. The included application has no external runtime dependencies.

## Installation

1. Download `MediaViewer-2.1.0-Lite-release.zip` from this repository's Releases section.
2. Back up any existing viewer files. Extract the archive into the desired media directory, retaining the `ajax/` folder.
3. Keep your existing media files and subdirectories in place. Configure PHP and secure the entire directory if content is private (see below).
4. Open `index.php` via HTTP(S). `index.html` also works, but `index.php` adds response security headers.

Example deployment:

```text
my-media/
├── index.php
├── index.html
├── media.php
├── media-common.php
├── viewer.js
├── style.css
├── ajax/
│   ├── browser.php
│   └── details.php
├── Photos/
│   └── landscape.jpg
└── Videos/
    └── clip.mp4
```

No absolute paths or configuration changes are required when moving the whole viewer. Prefer the clean release archive for deployment: the repository additionally contains documentation images that would otherwise appear in the media browser.

For a local development test (not a production server):

```sh
php -S 127.0.0.1:8080
```

Open `http://127.0.0.1:8080/index.php` in your browser.

## Usage

- In the top toolbar, choose **English**, **Nederlands**, **Español**, **Deutsch**, **Français** or **简体中文**. English is used until you make a choice. Changing the language keeps your current folder, filters, selected file and preview open.
- **Root / Up / Back / Refresh** navigate and reload folders.
- Use **Search**, **Type**, **Sort** and **Per page** to browse the current folder.
- Select a file to preview it. **Info** displays its size and modification date using the selected language’s number and date formats.
- **Prev / Next / Large / Slides / Original** control the media view. Use the left and right arrow keys to navigate or Escape to close the large view.

The language setting affects MediaViewer’s own controls. Native video controls use the browser’s language settings.

## Supported file extensions

Images: JPG, JPEG, PNG, GIF, WebP, AVIF, APNG, BMP, ICO.

Video candidates: MP4, M4V, WebM, OGG, OGV, MOV, MKV, AVI, MPG, MPEG.

Extension recognition does not guarantee playback. Files must pass the server's MIME checks and use formats/codecs the browser supports. MP4 (H.264/AAC where supported) and WebM are practical browser-oriented formats. No automatic remuxing, conversion or transcoding is performed.

## Performance design and limitations

| Setting | Value |
| --- | --- |
| Default page size | 100 entries per pane |
| Page size choices | 50, 100, 200 |
| Folder cache lifetime | 60 seconds |
| Folder cache limits | 12 folders / 50,000 entries total |
| Media HTTP cache | Private, max-age 60 seconds |
| Slideshow interval | 4 seconds |

The original release's technical notes report a synthetic local test with **10,000 empty media files and 500 directories in one folder**, a **175,023-byte JSON response** and **30.6 ms median response time** (10 measurements). These are historical local test figures, not a production benchmark or a guarantee. A cache miss still scans the complete current directory and transfers its names. Active streams occupy PHP and consume bandwidth. Selected images are delivered at original size; no automatic thumbnails or server-side conversion are performed. No multi-user load test is available.

## Security

**No built-in login.** Protect the entire deployment directory, including directly accessible static media, with web server authentication or an appropriate IP allowlist. Use HTTPS, disable directory listing and give PHP read-only access wherever possible. Do not mix confidential configuration, executable uploads or untrusted media with the viewer. PHP endpoint restrictions do not block direct web server requests to static files. Read [SECURITY.md](SECURITY.md) before deployment.

## License

No license was supplied with the original project. A license has not been assigned in this package; the repository owner should select one before offering the code for reuse under open-source terms.

<img src="https://img.shields.io/github/downloads/wootje/mediaviewerforwebhosting/total.svg"></img>
