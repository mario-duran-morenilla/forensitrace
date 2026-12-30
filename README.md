# forensitrace

## Technologies Used

- **HTML** defines the content of every page. `index.html` and `404.html` are in the root folder, and the other pages are in `public/`.
- **CSS** controls how the pages look. The shared styles are in `css/global.css`, and smaller files such as `css/blog.css` and `css/menu.css` cover one page or feature each.
- **JavaScript** adds the interactivity. It runs directly in the browser, so there is nothing to compile and no server is needed.
- **Git and GitHub** store the code and its history. **GitHub Pages** publishes the site.

Each JavaScript feature has its own file in `js/`:

| File | What it does | Page |
|---|---|---|
| `menu.js` | Opens and closes the navigation menu on small screens | All pages |
| `blog.js` | Shows only the posts of the chosen topic | `public/blog.html` |
| `contact.js` | Checks the form fields and shows an error next to them | `public/contact.html` |

The FAQ opens and closes its answers with the HTML elements `<details>` and `<summary>`, so it does not need JavaScript.

`menu.js` and `blog.js` follow the same steps: find the elements with `querySelector` or `querySelectorAll`, wait for a click with `addEventListener`, and then change the page.

### Use of AI

Claude, an AI assistant, wrote most of the code in `menu.js`, `blog.js` and `menu.css`, the first draft of Nicolas's personal page, and these two sections. It also explained the code to Nicolas, who added it to the project.

## Problems During the Development

- **The menu button did nothing.** The `<script>` line was above the button, so the code looked for a button that did not exist yet. We moved the script to the end of `<body>`.
- **Broken links on the home page.** Pages inside `public/` need `../` to reach the `css/` and `assets/` folders, but `index.html` is in the root folder and does not. We corrected the paths and checked every link.
- **GitHub rejected the first push.** The computer was using an old GitHub account without permission on the repository (error 403). We set the correct account for this project.
