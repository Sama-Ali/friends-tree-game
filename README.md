# Friends Tree Game 🌳

**لعبة شجرة الأصدقاء** — an educational Arabic math game for practicing reading data displays (tally tables, pictographs, bar graphs) and probability words.

Each question shows a chart, a bag or a drawer, and every correct answer lifts the bunny one rung up the ladder toward its friend at the top of the tree.

**▶ Play it:** https://friends-tree-game.vercel.app/

## Features💡

- **Fully Arabic, right-to-left:**
- **No-code question editor:** for the teacher, add, delete, reorder and duplicate questions, pick the correct answer, and build each question's chart (tally table, pictograph, bar graph, or bag/drawer/box of shapes) with a live preview, all from the browser.
- **Share by link:** custom questions are encoded in the game link itself, so no server or account is needed.
- **Save and load question sets** as JSON files to reuse them across lessons.
- **Instant feedback:** sound effects, a hopping bunny, a vine whose leaves blossom into flowers, and leaf confetti, plus a star score at the end.
- **Responsive:** works on classroom projectors, laptops and phones.


## Screenshot 📲
<img width="1762" height="890" alt="image" src="https://github.com/user-attachments/assets/6ac04a20-89e9-4e50-b53f-9ae9f8fea407" />

<img width="1791" height="887" alt="image" src="https://github.com/user-attachments/assets/fa6c5481-16bb-4cb0-8a59-502549682ae7" />

## Project structure🛠️

| File | Description |
| --- | --- |
| `index.html` | The game |
| `edit.html` | Question editor (add, delete, reorder, build charts, download questions, copy a game link with the questions) |
| `questions.js` | Default questions, chart drawing, plus saving and link-sharing helpers |
| `viz.css` | Styles for the charts, shared by the game and the editor |
| `assets/` | School logo, tree favicon and sound effects |


## Tech💻

Plain HTML, CSS and JavaScript
