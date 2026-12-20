# Archived Blowfish setup

This directory preserves the site's previous Blowfish layer as it stood before
the production switch to Halo Sakura on 2026-12-20:

- `layouts/` — the former root template overrides (head/footer widgets, views,
  comments, random image helper, robots.txt);
- `go.mod`, `go.sum` — the retired Blowfish v2.103.0 Hugo module declaration.

Nothing in this directory is read by Hugo. The active configuration is
`config/_default/`, the active theme is `themes/halo-sakura/`, and the active
site integrations live in the repository-root `layouts/partials/site/` and
`assets/css/site.css`.

The files are kept unchanged for reference and rollback. If they are ever
restored, restore them from Git history rather than copying them over the
active `layouts/` tree, because both define partials with the same names.
