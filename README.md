# Slimbus Studios website

The source for slimbusstudios.com, built with [Jekyll](https://jekyllrb.com).

## Run it locally

```
bundle install
bundle exec jekyll serve
```

Then open http://localhost:4000.

## Where things are

| To change | Edit |
| --- | --- |
| Hullblight | `_games/hullblight.md` |
| Hullblight's logos | `logo` and `logo_stacked` in `_games/hullblight.md` |
| Picture behind the logo on the game page | `header_scene` in `_games/hullblight.md` |
| Redirect from the game's old address | `old-game-address.html` |
| Home page | `index.html` |
| Email, Discord and social links | `_config.yml` |
| Follow list | `_includes/follow.html`, `assets/js/follow.js` |
| Colors and layout | `assets/css/style.css` |
| Images | `assets/images` |
| Footer cat | `assets/js/stroll.js` |
| Search and share details | `_includes/seo.html`, `_includes/structured-data.html` |
| Square picture for Google results | `assets/images/square-slimbus.png` |
| Images hidden from Google Images | `robots.txt` |
| Analytics and the cookie choice | `assets/js/analytics.js` |
| Privacy page | `privacy.md` |

Each game screenshot is saved twice: `name.webp` at 3840 x 2160 and `name-1920.webp` at 1920 x 1080.

The blog is hidden for now. To bring it back, remove `published: false` from `blog/index.html` and add a post. The menu link and the home page section return with the first post.

To add a blog post, create a file in `_posts` named `2027-01-15-title.md` with a `title` and `description` at the top.

Pushing to `main` publishes the site through GitHub Pages.
