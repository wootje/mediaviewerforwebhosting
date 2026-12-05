# MediaViewer 2.0 Lite

A lightweight, portable PHP image and video browser for large media collections.

### Highlights

- Automatic media root; install in any directory without changing paths.
- Compact responsive interface with light/dark themes.
- Current-directory-only scans, browser-side search/sort/pagination and bounded temporary cache.
- On-demand image/video loading and metadata; native video byte-range streaming.
- No database, cron jobs, server-side conversion or external dependencies.

### Installation

Download **MediaViewer-2.0-Lite-release.zip**, extract it into your media directory (retain `ajax/`), then open `index.php`. PHP 8.1+ and Fileinfo are required. Back up any existing viewer files first. The installation archive excludes documentation images and sample media.

### Important

No built-in authentication: protect the entire directory, including static media, at web server level when content is private. Playback depends on browser codecs. Large images are delivered at original size. The application code is unchanged from the supplied 2.0 Lite package. Documentation images are offline previews, not live-browser test evidence.
