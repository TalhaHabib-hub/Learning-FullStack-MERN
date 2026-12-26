require('dotenv').config();

const dns = require('node:dns');

dns.setServers(['8.8.8.8', '8.8.4.4']);

const path = require("path");
const express = require("express");
const mongoose = require('mongoose');

const storeRouter = require("./routes/storeRouter");
const { adminRouter } = require("./routes/adminRouter");
const rootDir = require("./utils/pathUtil");
const { error } = require("./controllers/errorController");





const app = express();

app.set("view engine", "ejs");
app.set("views", "views");

app.use(express.urlencoded());
app.use(express.static(path.join(rootDir, "public")));
app.use(storeRouter);
app.use(adminRouter);

app.use(error);

const PORT = 3000;

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  throw new Error('Missing required MONGO_URL environment variable');
}

mongoose.connect(MONGO_URL).then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on address http://localhost:${PORT}`);
  });
}).catch((err) => {
  console.log('MongoDB connection failed', err);
});

