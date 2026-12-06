# Team Workflow

## Who does what (Landing phase, Kollokfiumi I)

| Person | Task | Files |
|---|---|---|
| 1 | Header / navbar, shared styles | `index.html` header, `landing.css` Navbar block, `base.css` |
| 2 | Hero (text, buttons, curved image, blobs) | `index.html` #hero, `landing.css` Hero block |
| 3 | Quick cards + Features section | `index.html` .quick-cards + #features, `landing.css` Cards block |
| 4 | About, Contact, Footer | `index.html` #about #contact footer, `landing.css` About block |
| 5 | Login page + mobile testing | `login.html`, `login.css` |

## Git rules
1. Never push directly to `main`.
2. Before you start: `git checkout main && git pull`
3. Make your own branch: `git checkout -b feature/hero`
4. Commit often with clear messages: `git commit -m "Add hero buttons"`
5. Push: `git push -u origin feature/hero`, then open a **Pull Request** on GitHub.
6. One teammate reviews it, then it gets merged.
7. Edit only your own section/block to avoid conflicts.

## Course roadmap
1. **HTML5**: structure (done as a skeleton)
2. **CSS**: style everything to match the design → ✅ Kollokfiumi I
3. **Bootstrap 5**: rebuild layout with grid, navbar, cards
4. **JavaScript & jQuery**: interactivity, dashboards with sample data
5. **React.js**: components + routing → ✅ Kollokfiumi II
