# How to update the website

You only ever need to edit **two files**, using any text editor (Notepad, VS Code):

| To change…                                      | Edit this file      |
|-------------------------------------------------|---------------------|
| Bio, contact, interests, news, CV, research, group members | `content.js` |
| Publications                                    | `publications.js`   |

Save the file, then refresh the page in your browser. Nothing else needs to change.

## Common tasks

**Add a news item** in `content.js`, inside `news: [ ... ]`:
```js
{ date: "Dec 2026", text: "Paper accepted in Water Resources Research." },
```

**Add a group member**: copy one person block in `people: [ ... ]`, change the text, and put their photo in `images/`:
```js
{ name: "New Student", group: "Ph.D. Scholars", photo: "images/newstudent.jpg",
  since: "2026", email: "x@iitb.ac.in", link: "",
  topic: "Short research topic", bio: "Two or three sentences." },
```
`group` must match one of the names in `groupOrder`. Leave a field as `""` if you don't have it.

**Move someone to alumni**: delete their block from `people` and add a line to `alumni`:
```js
{ name: "Dr. A. Kumar", degree: "Ph.D. 2026", now: "Assistant Professor, NIT Calicut" },
```

**Add a publication** in `publications.js`: copy any `{ ... },` block, paste it at the top, change the text. The page sorts by year automatically.

**Add a project** in `content.js`, inside `projects: [ ... ]`:
```js
{ title: "Project name", agency: "DST-SERB", years: "2024 – 2027", role: "PI" },
```

## Tips
- Every item ends with a comma `,` and text stays inside quotes `"..."`.
- If the page goes blank after an edit, a comma or quote is usually missing on the line you changed.
- Photos: square or portrait, about 500 px wide, under 100 KB. Use lowercase file names (`name.jpg`, not `Name.JPG`), because web servers treat them as different.
- An empty list (e.g. `news: [],`) hides that section automatically.
- To change the link colour, edit the `--accent` line at the top of `style.css`.

## Files you don't need to touch
`index.html`, `research.html`, `publications.html`, `group.html` (page shells) and `render.js` (builds the pages).
