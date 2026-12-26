# Learning FullStack MERN

### 🏠 [Final project: Airbnb clone](Backend%20Learning/20th_upload_and_delete_file/README.md)

*StayFinder: guests browse homes, save favorites and read house rules, and hosts list, edit and delete homes with photo and PDF uploads. Built with Node.js, Express, EJS, Tailwind CSS and MongoDB. Click the link above for screenshots, features and setup.*

![Learning FullStack MERN overview](images/repo-overview.png)

A personal learning repository documenting my journey from frontend basics to full-stack development: **32 project folders, 539 source files and 28,000+ lines of code**, covering HTML, CSS, JavaScript, React, Redux, Node.js, Express, EJS, MySQL, MongoDB and Mongoose.

**Author:** Talha Habib

> The line counts cover hand-written HTML, CSS, JS, JSX and EJS only. They leave out `node_modules`, lock files and generated Tailwind output.

## About

This is not a single application. It is a **collection of independent projects and mini-exercises**, each in its own folder. The folders follow my progress, from plain HTML/CSS layouts, through React and Redux, to a 20-stage backend course (Node.js, Express, databases, sessions, authentication and file uploads), and finally a full-stack project that connects a React app to an Express API.

---

## MERN progress

![MERN progress](images/mern-progress.png)

All four letters of the stack are now covered in the code:

- **M**: MongoDB and Mongoose are used in backend stages 16 to 20 (an Airbnb-style app with a MongoDB Atlas database, sessions stored in MongoDB, user accounts and roles).
- **E**: Express runs through the whole backend course, from simple servers to MVC, sessions, validation and Multer uploads.
- **R**: React, Redux Toolkit and react-router-dom are used in the React projects and in the TalOn app.
- **N**: Node.js fundamentals are covered in stages 1 to 8.

**Next step:** the TalOn full-stack project still stores its items in a JSON file. Moving it to MongoDB is the natural way to join everything together.

---

## Repository structure

### Backend Learning: Node.js, Express and databases

[`Backend Learning/`](Backend%20Learning) holds the backend course, one folder per stage, many with a `what_learned.txt` of notes.

![Backend learning path](images/backend-path.png)

| Stage | Folder | What it covers |
|:---:|---|---|
| 1 | [`1st_NodeJSintro`](Backend%20Learning/1st_NodeJSintro) | What Node.js is, V8, non-blocking I/O |
| 2 | [`2nd_Installation`](Backend%20Learning/2nd_Installation) | Running the first JS file with Node |
| 3 | [`3rd_NodeServer`](Backend%20Learning/3rd_NodeServer) | Creating an HTTP server |
| 4 | [`4th_ReqRes`](Backend%20Learning/4th_ReqRes) | Request lifecycle, single thread and thread pool |
| 5 | [`5th_ParsingReq`](Backend%20Learning/5th_ParsingReq) | Streams, chunks and buffers, parsing form data |
| 6 | [`6th_EventLoop`](Backend%20Learning/6th_EventLoop) | Event loop, V8 vs libuv, modules |
| 7 | [`7th_NPMandTools`](Backend%20Learning/7th_NPMandTools) | npm, `package.json`, versions, nodemon |
| 8 | [`8th_ErrorAndDebugging`](Backend%20Learning/8th_ErrorAndDebugging) | Error handling and debugging |
| 9 | [`9th_IntroToExJs`](Backend%20Learning/9th_IntroToExJs) | Intro to Express: routing, middleware |
| 10 | [`10th_ExJSdeepdiv`](Backend%20Learning/10th_ExJSdeepdiv), [`10th_airbnb`](Backend%20Learning/10th_airbnb) | Routers, body-parser, Airbnb-style pages |
| 11 | [`11th_airbnb`](Backend%20Learning/11th_airbnb) | Styling the Express app with Tailwind CSS |
| 12 | [`12th_DynamicUiUsingEJS`](Backend%20Learning/12th_DynamicUiUsingEJS), [`12th_DynamicUiUsingEJS2`](Backend%20Learning/12th_DynamicUiUsingEJS2), [`12th_LibraryMangementWebsite`](Backend%20Learning/12th_LibraryMangementWebsite) | EJS templates and partials, library website |
| 13 | [`13th_MVC`](Backend%20Learning/13th_MVC), [`13th_task_given`](Backend%20Learning/13th_task_given) | Models, views, controllers, error controller |
| 14 | [`14th_DynamicPath-part1`](Backend%20Learning/14th_DynamicPath-part1) | Path parameters and query parameters |
| 15 | [`15th_IntroductionToSQL`](Backend%20Learning/15th_IntroductionToSQL) | Relational model, MySQL with `mysql2` |
| 16 | [`16th_IntroductionToMongoDB`](Backend%20Learning/16th_IntroductionToMongoDB) | NoSQL documents, MongoDB driver, Atlas |
| 17 | [`17th_Introduction_to_mongoose`](Backend%20Learning/17th_Introduction_to_mongoose) | Mongoose schemas and models |
| 18 | [`18th_CookiesAndSessions`](Backend%20Learning/18th_CookiesAndSessions) | Cookies, `express-session`, sessions stored in MongoDB |
| 19 | [`19th_Authentication_and_Authorization`](Backend%20Learning/19th_Authentication_and_Authorization) | Sign up and login with `bcryptjs`, `express-validator`, guest and host roles |
| 20 | [`20th_upload_and_delete_file`](Backend%20Learning/20th_upload_and_delete_file) | Multer file uploads, deleting files with `fs`. **Final project: [Airbnb clone](Backend%20Learning/20th_upload_and_delete_file/README.md)** |

### Full-stack project

[`TalOnFullStackProject/`](TalOnFullStackProject) is a shopping-bag app built in stages.

| Folder | What it is |
|---|---|
| `1-pre-built-bundle` | A plain HTML/CSS/JS version (`old-clone`) plus a starter Node backend |
| `2-TalOn-react` | The React frontend: Vite, react-router-dom, Redux Toolkit |
| `2-actual-backend` | The Express API that serves the items |

![TalOn architecture](images/talon-architecture.png)

### React & Redux projects

| Folder | Description |
|---|---|
| [`Calculator`](Calculator) | Calculator app built with React and Bootstrap |
| [`Healthy-Food`](Healthy-Food) | Food / health UI built with React |
| [`TodoApp`](TodoApp) | Todo list in React, with the Context API |
| [`clock`](clock) | Clock app in React |
| [`social-media`](social-media) | Social media style UI with react-router and Context |
| [`Redux-learning`](Redux-learning) | Redux practice: plain Redux, React + Redux (counter), and Redux Toolkit |

### HTML, CSS & JavaScript projects

| Folder | Description |
|---|---|
| [`Learing CSS`](Learing%20CSS) | CSS learning exercises |
| [`HTML & CSS projects`](HTML%20%26%20CSS%20projects) | Assorted HTML/CSS practice |
| [`JS`](JS) | JavaScript exercises and snippets (arrays and loops, DOM, advanced functions, calculator) |
| [`Market`](Market) | Market / e-commerce style UI |
| [`My portfolio`](My%20portfolio) | Personal portfolio website |
| [`CricketGame`](CricketGame) | Cricket-themed mini game |
| [`Todo App`](Todo%20App) | Todo list in plain HTML/CSS/JS (an earlier version of `TodoApp`) |
| [`chemistry department`](chemistry%20department) | UI themed around a chemistry department |
| [`voiceUsing`](voiceUsing) | Voice / speech experiment |
| [`keyCode`](keyCode) | Keyboard event experiments |
| [`Custom Checkbox`](Custom%20Checkbox) | Custom-styled checkbox component |
| [`progress`](progress) | Progress bar component |
| [`search-expands`](search-expands) | Expanding search bar |
| [`Scroll-animation`](Scroll-animation) | Scroll-triggered animations |
| [`blur-loading`](blur-loading) | Blur-effect loading screen |
| [`cards-moving`](cards-moving) | Card animation experiment |
| [`circle-folder`](circle-folder) | Circular UI animation |
| [`login-title-animation`](login-title-animation) | Animated login page title |
| [`mouse-floater`](mouse-floater) | Mouse-following effect |
| `Amazon-UI-clone-for-Desktop-only` † | Amazon-style desktop UI clone |
| `Fliping-Card` † | Card flip animation |
| `Learning-HTML` † | HTML basics |
| `Profile-card-UI` † | Profile card UI |
| `Side-bar-using-html-and-CSS` † | Sidebar built with HTML and CSS |

† These five folders are separate Git repositories that were copied into this one, so their files are not tracked here yet and they show up as empty folders on GitHub.

*Folder names and contents may change as new projects are added.*

---

## Tech stack

| Area | Tools |
|---|---|
| **Frontend** | HTML, CSS, JavaScript, React (Vite), Bootstrap, Tailwind CSS, react-router-dom |
| **State management** | Redux, Redux Toolkit, Context API, `useState` / `useReducer` |
| **Backend** | Node.js, Express, EJS templates, body-parser, Multer (file uploads), nodemon |
| **Auth & sessions** | express-session, connect-mongodb-session, bcryptjs, express-validator |
| **Databases** | MongoDB (Atlas) with Mongoose, MySQL with `mysql2` |

Not every folder uses the full stack. Many are frontend-only practice projects.

---

## Getting started

```bash
git clone https://github.com/TalhaHabib-hub/Learning-FullStack-MERN.git
cd Learning-FullStack-MERN
```

**Plain HTML/CSS/JS projects:** open the folder's `index.html` in your browser.

**React projects** (Calculator, TodoApp, Redux-learning, …):

```bash
cd TodoApp
npm install
npm run dev
```

**Run the TalOn full-stack project** (two terminals):

```bash
# terminal 1: API on http://localhost:8080
cd TalOnFullStackProject/2-actual-backend
npm install
npm start

# terminal 2: React app
cd TalOnFullStackProject/2-TalOn-react
npm install
npm run dev
```

**Backend Learning, stages 1 to 14:** `cd` into a stage folder, run `npm install`, then `npm start` (or `node app.js` for the early ones). Check each folder's `package.json` for the exact script.

**Backend Learning, stages 15 to 20** need a database and a local setup step:

- **Stage 15** uses MySQL. Create a database called `air_bnb` and set your own credentials in `utils/databaseUtil.js`.
- **Stages 16 to 20** use MongoDB. Create your own free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and put its connection string in the `MONGO_URL` constant in that stage's `app.js` (stage 16 keeps it in `utils/databaseUtil.js`).

```bash
cd "Backend Learning/20th_upload_and_delete_file"
npm install
npm start        # runs nodemon and the Tailwind watcher, then open http://localhost:3000
```

---

## Purpose

- A **learning log** tracking progress in frontend and full-stack development
- A **sandbox** for trying new UI ideas, animations, and JS concepts
- A **reference** for revisiting past exercises

## Contributing

This is a personal learning repository and isn't actively seeking contributions, but feel free to explore, fork, or open an issue.

## Author

**Talha Habib**: [@TalhaHabib-hub](https://github.com/TalhaHabib-hub)
