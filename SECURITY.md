# Security and deployment

MediaViewer is a read-only media browsing application, not an authentication or access-control system.

## Before publishing

- Protect the entire media directory using web server authentication or IP-based access control if the contents are private. Enforce the same policy for HTML, PHP, AJAX and directly served media files.
- Use HTTPS and disable directory listing. Keep PHP and the server patched.
- Keep application and media files read-only to the PHP process where possible. Do not accept untrusted uploads or place secrets alongside media.
- The browser retains recent folder names in memory and may cache media privately for 60 seconds. For highly sensitive files, consider changing the media response cache policy in `media.php` to `private, no-store` and applying appropriate server cache policies to direct media URLs as well.
- Only deploy the clean runtime release, not the repository's `.git` directory or documentation assets. Disable detailed PHP error output in production.

## Existing safeguards and limits

The PHP path resolver restricts paths to the viewer directory and rejects hidden path segments and symlinks. The media endpoint checks extensions and MIME type, uses security headers, and supports partial responses. The interface uses DOM text nodes for file names instead of interpolating them as HTML. These controls are not a guarantee of security and cannot prevent direct static access by the web server. The application does not implement login, rate limiting, or an audit log. Full live-server and concurrent-load testing has not been performed.

Report suspected vulnerabilities privately to the repository owner. Avoid publicly posting secrets or exploit details before the issue has been investigated. No security contact address was supplied for this package.
