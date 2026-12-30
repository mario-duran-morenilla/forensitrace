# forensitrace

## Product Design

**Product:** A simplified digital forensics tool, offered by subscription, that builds on the topic of our Practical Work I.

**Problem:** Professional forensic tools are often expensive and complex. Small businesses and schools rarely have a cybersecurity department, so after an incident they may not know where to start, and evidence can be lost.

**User need:** Non-specialists need to know what happened, keep the evidence intact and explain it to others.

**Value proposition:** Guided evidence collection, an event timeline, integrity checks with SHA-256 hashes and readable reports, at a price small organisations can consider.

**Why we chose it:** It addresses a group that expensive professional tools tend to leave out, and a subscription spreads the cost over time.

**How it translates into the website:**

* Home presents the value proposition and key benefits.
* Product explains features, use cases and plans.
* Contact lets a prospective customer request a demo (front-end only, no data is stored).
* FAQ and Legal answers common questions and shows legal notices.

## Role Assignment Criteria

We assigned roles by considering each member's skills and interests, and balanced pages and documentation so that everyone had a comparable workload.

| Member | Role | Main reason |
| :--- | :--- | :--- |
| Mario Durán Morenilla | CEO and COO | Coordination, repository setup and deployment |
| Juan Martín-Gil Fanconi | CPO and CFO | [Reason: product, plans and budget] |
| Jaime Casado Portuondo | Lead Designer / UX-UI Lead | [Reason: visual design] |
| Nicolas Iglesias Lobatch | CTO | HTML, CSS, JavaScript, and Git |
| Georgi Nikolov Rumenov | CMO | Content writing, messaging, and documentation |

## Technologies Used

* **HTML:** Defines the content of every page. `index.html` and `404.html` are in the root folder, and the other pages are in `public/`.
* **CSS:** Controls how the pages look. The shared styles are in `css/global.css`, and smaller files such as `css/blog.css` and `css/menu.css` cover one page or feature each.
* **JavaScript:** Adds the interactivity. It runs directly in the browser, so there is nothing to compile and no server is needed.
* **Git and GitHub:** Store the code and its history. **GitHub Pages** publishes the site.

**JavaScript files in `js/`:**

| File | What it does | Page |
| :--- | :--- | :--- |
| `menu.js` | Opens and closes the navigation menu on small screens | All pages |
| `blog.js` | Shows only the posts of the chosen topic | `public/blog.html` |
| `contact.js` | Checks the form fields and shows an error next to them | `public/contact.html` |

**FAQ:** Opens and closes its answers with the HTML elements `<details>` and `<summary>`, so it does not need JavaScript.

**How the scripts work:** `menu.js` and `blog.js` follow the same steps: find the elements with `querySelector` or `querySelectorAll`, wait for a click with `addEventListener`, and then change the page.

## Partner Selection

We selected six real digital forensics and investigation companies shown on the Partners page: Magnet Forensics, Cellebrite, Exterro, Belkasoft, Oxygen Forensics, and MSAB.

| Company | Relation to our domain | Value of the connection |
| :--- | :--- | :--- |
| Magnet Forensics | Computer, mobile and cloud forensics software (Magnet AXIOM) | Fast evidence triage inspires our guided collection workflow |
| Cellebrite | Mobile device data extraction for investigations | Helps address incidents starting on employee phones |
| Exterro | Disk image processing (FTK) and legal/privacy compliance | Court-ready evidence focus aligns with hashing and reports |
| Belkasoft | All-in-one computer, mobile and cloud analysis (Belkasoft X) | Timeline and artefact analysis mirrors our timeline view |
| Oxygen Forensics | Phone, app, cloud and drone extraction (Oxygen Forensic Detective) | Clarifies key data sources in real investigations |
| MSAB | Mobile forensics (XRY) and investigator training | Training style inspires step-by-step guidance for non-experts |

## Description of Your Team Work

* We agreed on the product idea and split roles, pages and documentation.
* One member created the repository, the folder structure with empty files and the GitHub Pages deployment.
* Each member added content to their pages in stages, using Git to share changes.
* We unified the navigation bar and footer across pages.
* We checked links and images on the published site.

## Problems During the Development

| Problem | Solution |
| :--- | :--- |
| Merge conflict when two people changed the same page | Resolved it by hand before committing |
| Push rejected because the remote had newer commits | Pulled the changes before pushing again |
| Spaces and accents in the CV file name could break the link | Renamed the file |
| The 404 page can appear at any address, breaking relative paths | Added a `<base>` tag |
| A Windows system file (`desktop.ini`) was committed | Removed it and added it to `.gitignore` |
| Menus and footers differed between pages | Agreed on a single version |

## Conclusions

**Product:** There is a clear need for simpler and more affordable forensic tools, although a real product would require validation with users and legal advice on handling evidence and personal data.

**Teamwork:** Agreeing on file names and structure early let us work in parallel. Updating our local copy before editing avoids most conflicts.

**Technical choices:** A static site was enough to present the startup, and it is simple to deploy. Its limit is that forms cannot store or send data by themselves.

**Experience:** We gained practical knowledge of web structure, version control and publishing a real site.