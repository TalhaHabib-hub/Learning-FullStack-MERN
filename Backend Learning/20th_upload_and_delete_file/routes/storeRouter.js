const {
  home,
  store,
  favorites,
  Postfavorites,
  favHomeDelete,
  houseRulesPage,
  houseRulesPdf,
  downloadHouseRulesPdf,
} = require("../controllers/controller.js");
const express = require("express");
const storeRouter = express.Router();

storeRouter.get("/", home);
storeRouter.get("/store", store);
storeRouter.get("/store/favorites", favorites);
storeRouter.post("/store/favorite/:id", Postfavorites);
storeRouter.use("/rules", (req, res, next) => {
  if (!req.session.isLoggedIn) {
    return res.redirect("/login");
  }
  next();
});
storeRouter.get("/rules/:homeId", houseRulesPage);
storeRouter.get("/rules/:homeId/file", houseRulesPdf);
storeRouter.get("/rules/:homeId/download", downloadHouseRulesPdf);
storeRouter.get("/store/fav-delete/:id",favHomeDelete);

module.exports = storeRouter;
