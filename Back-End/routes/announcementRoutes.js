const express = require("express");
const router = express.Router();
const upload = require("../middlewares/multerConfig");

const {
  createAnnounce,
  getAllAnnouncements,
  updateAnnouncement,
  deleteAnnouncement,
  getAnnouncementByID,
} = require("../controllers/announcementController");

router
  .route("/")
  .post(upload.single("photo"), createAnnounce)
  .get(getAllAnnouncements);

router
  .route("/:id")
  .get(getAnnouncementByID)
  .patch(upload.single("photo"), updateAnnouncement)
  .delete(deleteAnnouncement);

module.exports = router;
