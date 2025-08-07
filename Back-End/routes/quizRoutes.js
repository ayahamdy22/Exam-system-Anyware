const express = require("express");
const {
  createQuiz,
  getAllQuizes,
  getQuizByID,
  updateQuiz,
  deleteQuiz,
} = require("../controllers/quizController");
const router = express.Router();

router.route("/").post(createQuiz).get(getAllQuizes);
router.route("/:id").get(getQuizByID).patch(updateQuiz).delete(deleteQuiz);

module.exports = router;
