# URB.N website

Website for **URB.N — Nexus for Urbanism & Urban Design**, University of Florida.

It is a plain static site: HTML, CSS and JavaScript files only. There is nothing
to install, no build step and no server code. GitHub Pages hosts it as is.

## See it on your computer

Double-click `index.html`. It opens in your browser and every page works.

## Folder layout

```
index.html            Home
about.html            About
research.html         Research (the three Nexus themes + focus areas)
projects.html         Projects (cards that open a detail pop-up)
people.html           People (cards that open a bio pop-up)
publications.html     Publications (search + filters)
news.html             News & events
get-involved.html     Get involved
contact.html          Contact
css/style.css         All styling (colors and fonts are at the top)
js/data.js            ALL changing content: people, projects, publications, news, contact
js/main.js            Shared menu, footer, pop-ups, filters (rarely needs editing)
images/               Put photos here
.nojekyll             Tells GitHub Pages to serve the files exactly as they are
```

## Updating content

Almost every update is an edit to **`js/data.js`**:

| To do this | Edit this list in `js/data.js` |
|---|---|
| Add or change a team member | `people` |
| Add a project | `projects` |
| Add a paper, report or talk | `publications` |
| Post news or an event | `news` |
| Add a partner | `partners` |
| Change email, phone, office, social links | `site` |
| Change the research theme text | `themes` |

Copy an existing entry, paste it below, and change the text. Keep the commas
between entries and the quotes around text.

### Placeholder markers

Some entries carry a flag that shows a small badge on the site:

- `placeholder: true` shows a yellow **Placeholder** badge: sample text that must be replaced.
- `confirm: true` shows a grey **To confirm** badge: real information that Carla still needs to check.

Delete the flag once the entry is final. Before launch, search `data.js` for
`placeholder` and `confirm` to find anything left.

### Photos

1. Put the file in `images/`, named simply, e.g. `images/jannatul-arzu.jpg`.
2. In `data.js`, set `photo: "images/jannatul-arzu.jpg"` (people) or
   `image: "images/lead-r.jpg"` (projects).

Tips: square headshots, about 800×800 px; landscape project images, about
1600×1000 px; keep each file under ~500 KB. Projects without an image show a
generated city-block drawing instead.

The home-page background photo is set in `css/style.css` under `.hero-bg`.
The About photo is in `about.html`.

### Text that lives in the HTML pages

Longer fixed text (mission, approach, get-involved lists, page headings) is
written directly in each `.html` file. Look for the visible sentence and edit it.

### Adding or removing a page in the menu

Edit the `NAV` list near the top of `js/main.js`.

## Publishing on GitHub Pages

1. Upload the **contents** of this folder (not the folder itself) to the repository root.
2. In the repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   choose `main` and `/ (root)`, then **Save**.
3. After a minute the site is live at `https://<account>.github.io/<repository>/`.

All links are relative, so the site works at that address and on a custom domain.

## Before launch: checklist

- [ ] Replace the team photos (currently stock images) with real headshots
- [ ] Add real bios and emails for each person
- [ ] Confirm or correct every **To confirm** item (projects, Carla's bio, NCBDS year, founding news)
- [ ] Replace every **Placeholder** item, or delete it
- [ ] Add phone, office room and social links in `site`
- [ ] Replace the hero and About photos with lab or Florida fieldwork images
- [ ] Add partner names and links
