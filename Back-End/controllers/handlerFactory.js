const { catchAsync } = require("../utils/catchAsync");
const AppError = require("../utils/appError");

exports.createOne = (Model) =>
  catchAsync(async (req, res, next) => {
    let newModel = req.body;

    if (req.file) {
      newModel.photo = `/uploads/${req.file.filename}`;
    }

    let doc = await Model.create({ ...newModel });

    res.status(200).json({
      status: "success",
      data: {
        data: doc,
      },
    });
  });

exports.getAll = (Model) =>
  catchAsync(async (req, res, next) => {
    let doc = await Model.find();

    res.status(200).json({
      status: "success",
      results: doc.length,
      data: {
        data: doc,
      },
    });
  });

exports.getOne = (Model) =>
  catchAsync(async (req, res, next) => {
    let doc = await Model.findById(req.params.id);

    if (!doc) return next(new AppError(404, "No Document found with that ID"));

    res.status(200).json({
      status: "Success",
      data: {
        data: doc,
      },
    });
  });

exports.updateOne = (Model) =>
  catchAsync(async (req, res, next) => {
    let { id } = req.params;
    let updateModel = { ...req.body };

    if (req.file) {
      updateModel.photo = `/uploads/${req.file.filename}`;
    }

    let doc = await Model.findByIdAndUpdate(id, updateModel, { new: true });

    if (!doc) {
      return next(new AppError(404, "No Document found with that ID"));
    }

    res.status(200).json({
      status: "success",
      data: {
        data: doc,
      },
    });
  });

exports.deleteOne = (Model) =>
  catchAsync(async (req, res, next) => {
    let doc = await Model.findByIdAndDelete(req.params.id);

    if (!doc) {
      return next(new AppError(404, "No Document found with that ID"));
    }

    res.status(204).json({
      status: "success",
      data: null,
    });
  });
