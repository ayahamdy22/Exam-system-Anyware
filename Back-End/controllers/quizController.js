const Quiz = require("../models/quiz");
const factory = require("./handlerFactory");

exports.createQuiz = factory.createOne(Quiz);

exports.getAllQuizes = factory.getAll(Quiz);

exports.getQuizByID = factory.getOne(Quiz);

exports.updateQuiz = factory.updateOne(Quiz);

exports.deleteQuiz = factory.deleteOne(Quiz);
