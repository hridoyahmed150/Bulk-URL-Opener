# Bulk URL Opener - Chrome Extension

This Chrome extension allows you to paste multiple URLs and open them all in new tabs at once.

## Features
- **Bulk URL opener**: Paste multiple URLs and open them all in new tabs simultaneously
- **URL-only extraction**: Automatically extracts ONLY URLs, removes all other text
- **Smart URL detection**: Finds URLs with/without protocols, www domains, and plain domains
- **Auto-formatting**: Removes blank lines and separates URLs cleanly
- **Manual extraction**: "Clean & Format" button for instant URL extraction
- Smart URL detection (works with or without http/https prefix)
- Preserves query parameters and URL fragments

## Installation Instructions

1. **Open Chrome Extensions Page**
   - Go to `chrome://extensions/` in your Chrome browser
   - Or click the three dots menu → More tools → Extensions

2. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top right corner

3. **Load the Extension**
   - Click "Load unpacked"
   - Select the `links-new-tab-extension` folder
   - The extension should now appear in your extensions list

4. **Verify Installation**
   - You should see the extension icon in your Chrome toolbar
   - Click the icon to open the bulk URL opener interface

## Using the Bulk URL Opener

1. **Click the extension icon** in your Chrome toolbar
2. **Paste multiple URLs** in the text area (one per line)
   ```
   https://github.com
   https://stackoverflow.com
   https://google.com
   reddit.com
   youtube.com
   ```
3. **Click "Open All URLs"** - all links will open in new tabs
4. **Keyboard shortcut**: Use `Ctrl+Enter` (or `Cmd+Enter` on Mac) to quickly open all URLs

### Bulk URL Features:
- **URL-only extraction**: Automatically extracts ONLY URLs, removes all other text
- **Smart URL detection**: Finds URLs with/without protocols, www domains, and plain domains
- **Auto-formatting**: Removes blank lines and separates URLs cleanly
- **Manual extraction**: "Clean & Format" button for instant URL extraction
- Supports URLs with or without `http://`/`https://` prefix
- Automatically detects and counts valid URLs
- Opens tabs in the background (won't steal focus)
- Removes duplicates automatically
- Perfect for extracting URLs from mixed content

### URL Extraction Examples:

**Before pasting/formatting:**
```
Hey check out these sites: https://github.com and www.google.com
Also visit stackoverflow.com reddit.com for more info.
Don't forget https://youtube.com!
```

**After auto-extraction:**
```
https://github.com
www.google.com
stackoverflow.com
reddit.com
https://youtube.com
```

**What gets extracted:**
- `https://example.com` ✅
- `http://example.com` ✅
- `www.example.com` ✅
- `example.com` ✅
- `subdomain.example.com` ✅
- Regular text like "check out" ❌ (filtered out)

**URL Cleaning Examples:**
- `https://youtube.com!/` → `https://youtube.com` ✅ (removes !/)
- `google.com.,` → `google.com` ✅ (removes punctuation)
- `reddit.com///` → `reddit.com` ✅ (removes extra slashes)
- `https://example.com?param=value&other=test` → `https://example.com?param=value&other=test` ✅ (preserves query params)
- `https://site.com#section` → `https://site.com#section` ✅ (preserves fragments)
- `https://api.com/search?q=test.,` → `https://api.com/search?q=test` ✅ (removes trailing punctuation only)

## Icons (Optional)

The extension references icon files that you can create:
- `icon16.png` - 16x16 pixels (toolbar icon)
- `icon48.png` - 48x48 pixels (extension management page)
- `icon128.png` - 128x128 pixels (Chrome Web Store)

You can create simple icons using any image editor, or the extension will work without custom icons (Chrome will use a default icon).

## How It Works

The extension provides a popup interface that:
1. Extracts URLs from any text you paste
2. Removes non-URL content and cleans URLs
3. Opens all valid URLs in new tabs simultaneously
4. Preserves query parameters and URL fragments

## Troubleshooting

- If the extension doesn't open URLs, check that it has "tabs" permission
- Make sure URLs are valid - the extension will show detected URL count
- Use the "Clean & Format" button if auto-formatting doesn't work
- Check that popup blocker isn't blocking the new tabs

## Privacy

This extension:
- Only opens URLs that you manually paste
- Does not collect or transmit any data
- Requires "activeTab" and "tabs" permissions only
- All processing happens locally in your browser
- Does not modify any website content
