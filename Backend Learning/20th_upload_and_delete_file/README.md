# StayFinder: Airbnb Clone

**Final project of the Backend Learning course** (stage 20: upload and delete files). A full-stack Airbnb-style booking site where hosts list homes and guests browse, save favorites and read house rules. It is built with Node.js, Express, EJS, Tailwind CSS and MongoDB, and has no React: every page is rendered on the server.

[← Back to the main repository](../../README.md)

![StayFinder home page](screenshots/01-home-visitor.jpg)

---

## Features

### For everyone
- A landing page with a hero banner and a grid of registered homes, with photo, location and price per night.
- **Sign up** with server-side validation, choosing a **Guest** or **Host** account.
- **Log in and log out** with sessions stored in MongoDB.

### For guests
- Save homes to **Favorites** with the heart button, and remove them again from the Favorites page.
- Open a home's **house rules**: a PDF viewer inside the site with a **Download PDF** button (login required).

### For hosts
- A **host dashboard** with shortcuts to add a home and to manage homes.
- **Add a home** with name, location, price, description, a photo (JPG or PNG) and an optional house-rules PDF.
- **Edit** a home's details, or **delete** it. Deleting removes the database record and also the uploaded photo and PDF from disk.

### Under the hood
- Passwords are hashed with **bcryptjs** (cost 12). Plain-text passwords are never stored.
- Sign-up input is checked with **express-validator**: name letters only, valid email, strong password (8+ characters with upper case, lower case, a number and a special character), matching confirmation, a chosen account type and accepted terms.
- **Multer** handles two upload fields and only accepts the right file types: JPG or PNG images for the photo, PDF for the house rules.
- The navigation bar changes with the signed-in role.

---

## Screenshots

### Sign up and choose a role

<table>
  <tr>
    <td width="60%"><img src="screenshots/02-signup.jpg" alt="Create an account form"/></td>
    <td width="40%" valign="middle"><img src="screenshots/03-account-type.jpg" alt="Account type dropdown with Guest and Host"/><br/><sub>The account type decides what the user sees after login.</sub></td>
  </tr>
</table>

### Guest experience

![Guest explore page](screenshots/04-guest-explore.jpg)

| House rules viewer | Favorite homes |
|---|---|
| ![House rules PDF viewer](screenshots/05-house-rules.jpg) | ![Favorite homes page](screenshots/06-favorites.jpg) |

### Host experience

![Host explore page](screenshots/07-host-explore.jpg)

| Host dashboard | Add a home |
|---|---|
| ![Host dashboard](screenshots/08-host-dashboard.jpg) | ![List your home form](screenshots/09-add-home.jpg) |

| Manage homes (edit and delete) | Update a home |
|---|---|
| ![Registered homes with edit and delete buttons](screenshots/10-manage-homes.jpg) | ![Update your home form](screenshots/11-edit-home.jpg) |

---

## How it works

```mermaid
flowchart LR
    B["Browser"] -->|"HTTP request"| E["Express app"]
    E --> S["express-session<br/>(sessions in MongoDB)"]
    E --> M["Multer<br/>(photo and PDF uploads)"]
    E --> R["Routers<br/>auth · store · admin"]
    R --> C["Controllers"]
    C --> D["Mongoose models<br/>homes · users"]
    D --> A[("MongoDB Atlas")]
    C --> F[("uploads/ and rules/<br/>files on disk")]
    C --> V["EJS views<br/>+ Tailwind CSS"]
    V --> B
```

The project follows the **MVC** pattern from stage 13: routes call controllers, controllers use Mongoose models and render EJS views.

---

## Tech stack

| Area | Tools |
|---|---|
| **Server** | Node.js, Express 4 |
| **Views and styling** | EJS templates with partials, Tailwind CSS 3 |
| **Database** | MongoDB Atlas with Mongoose |
| **Auth and sessions** | express-session, connect-mongodb-session, bcryptjs, express-validator |
| **File uploads** | Multer (disk storage, file filters), Node `fs` for deleting files |
| **Dev tools** | nodemon, Tailwind CLI |

---

## Project structure

```text
20th_upload_and_delete_file/
├── app.js                  # app setup: sessions, Multer, routers, MongoDB connection
├── controllers/
│   ├── controller.js       # homes, favorites, house rules, auth handlers
│   └── errorController.js  # 404 page
├── models/
│   ├── appModel.js         # Home schema
│   └── userModel.js        # User schema (with favourites)
├── routes/
│   ├── authRouter.js       # /login, /signup, /logout
│   ├── storeRouter.js      # browsing, favorites, house rules
│   └── adminRouter.js      # add, edit, delete homes
├── views/
│   ├── admin/              # dashboard, add/edit home, home list
│   ├── auth/               # login, signup
│   ├── store/              # home, favorites, house rules, 404
│   └── partials/           # head, nav, favourites
├── public/                 # compiled Tailwind CSS (output.css) and home.css
├── uploads/                # uploaded home photos
├── rules/                  # uploaded house-rules PDFs
└── utils/pathUtil.js
```

### Data models

| Home | | User | |
|---|---|---|---|
| `houseName` | String, required | `firstName` | String, required |
| `location` | String, required | `lastName` | String |
| `price` | Number, required | `email` | String, required, unique |
| `photo` | path to the image in `uploads/` | `password` | bcrypt hash |
| `homeRules` | path to the PDF in `rules/` | `userType` | `guest` or `host` |
| `description` | String | `favourites` | list of Home ids |

---

## Routes

| Method | Path | What it does |
|---|---|---|
| GET | `/` | Landing page with all homes |
| GET / POST | `/signup` | Sign-up form, create an account |
| GET / POST | `/login` | Login form, start a session |
| POST | `/logout` | End the session |
| GET | `/store` | Browse homes (guest) |
| GET | `/store/favorites` | List the signed-in user's favorites |
| POST | `/store/favorite/:id` | Add a home to favorites |
| GET | `/store/fav-delete/:id` | Remove a home from favorites |
| GET | `/rules/:homeId` | House-rules page with the PDF viewer (login required) |
| GET | `/rules/:homeId/file` | Serve the PDF |
| GET | `/rules/:homeId/download` | Download the PDF |
| GET | `/admin` | Host dashboard |
| GET / POST | `/admin/add-home` | Add-home form, save a new home |
| GET | `/admin/home-list` | Manage homes |
| GET / POST | `/admin/add-home/:id`, `/admin/edit-home` | Edit-home form, save changes |
| GET | `/admin/delete-home/:id` | Delete a home and its files |

---

## Getting started

**You need:** a current LTS version of Node.js, and a free [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or any MongoDB connection string).

```bash
git clone https://github.com/TalhaHabib-hub/Learning-FullStack-MERN.git
cd "Learning-FullStack-MERN/Backend Learning/20th_upload_and_delete_file"
npm install
```

1. Open `app.js` and set `MONGO_URL` to **your own** MongoDB connection string.
2. Start the app. This runs nodemon and the Tailwind watcher together:

```bash
npm start
```

3. Open <http://localhost:3000>.

**Try it out:**
1. Sign up once as a **Host** and once as a **Guest** (use two browsers or a private window).
2. As the host, add a few homes with a JPG or PNG photo and a small PDF of house rules.
3. As the guest, save a home to favorites and open its house rules.
4. Back as the host, edit a home and delete one. Check that the files disappear from `uploads/` and `rules/`.

---

## What this stage teaches

- Accepting `multipart/form-data` with **Multer**: disk storage, random file names, and a file filter per field.
- Serving uploaded files as static content, and streaming a PDF back to the browser or as a download.
- Deleting files safely with `fs.unlink`, so removing a home also cleans up its photo and PDF.
- Putting everything from stages 16 to 19 together: MongoDB and Mongoose, sessions, and authentication with validation.

## Next steps

- Let hosts replace the photo and house-rules PDF when editing a home (the edit form shows the file fields, but only the text fields are saved today).
- Enforce the host role on the server for `/admin` routes (today the menu changes by role, and the routes only check that you are logged in).
- Move the MongoDB connection string and session secret into a `.env` file.
- Use POST or DELETE requests for delete actions, and add booking dates and search.

---

**Built with ♥ by Talha Habib**: [@TalhaHabib-hub](https://github.com/TalhaHabib-hub)
