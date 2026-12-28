# CoRe-web

Website for the computational relativity collaboration, www.computational-relativity.org

A plain [Jekyll](https://jekyllrb.com/) site. GitHub Pages builds it on every push; there is nothing to install or compile, and no external libraries are loaded.

## Put it online

1. Create a repository on GitHub and push the contents of this folder to its `main` branch.
2. In the repository: Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`.
3. After a minute or two the site is at `https://<owner>.github.io/<repo>/`. If the repository is named `<owner>.github.io`, it is at `https://<owner>.github.io/`.

To use www.computational-relativity.org, enter it under Settings > Pages > Custom domain, and point the `www` DNS record (CNAME) to `<owner>.github.io`. No file needs to be edited: links adapt to the address.

## Update it

Edit files on github.com or push them; the site rebuilds by itself.

| To change | Edit |
| --- | --- |
| News | add `_posts/YYYY-MM-DD-name.md` (copy an existing one). Categories: `Papers`, `CoRe-Database`, `Computing` |
| Team | one file per person in `_team/`; move it to `_team.past/` when they leave |
| Resources | one file per entry in `_resources/` |
| Videos | one file per video in `_viz/` |
| Pages | `_pages/`, `index.md` |
| Menu | `_data/navigation.yml` |
| Tables | JSON files in `assets/gwdb/` and `assets/eos/` |
| Images | `assets/images/` (1600 px wide is enough; 600 px for team photos) |

## Theme

`_layouts/`, `_includes/`, `assets/css/style.css` and `assets/js/site.js`.
Colours and page width are set at the top of the stylesheet.

## Preview locally (optional)

    bundle install
    bundle exec jekyll serve

then open http://localhost:4000. This needs Ruby and Bundler.
