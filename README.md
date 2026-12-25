# TapAndGround website

Static website in English and Turkish, with the Impressum and privacy policy also in German. No dependencies apart from Node.

- `content/config.mjs`: name, email, address, form and newsletter connections
- `content/en.mjs`, `content/tr.mjs`: all texts
- `content/legal.mjs`: Impressum and privacy policy
- `src/`: styles, script and images
- `node build.mjs`: builds the site into `dist/` and lists what is still missing

Upload the contents of `dist/` to any web host.
