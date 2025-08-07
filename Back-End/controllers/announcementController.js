const Announcement = require("../models/announcement");
const factory = require("./handlerFactory");

exports.createAnnounce = factory.createOne(Announcement);

exports.getAllAnnouncements = factory.getAll(Announcement);

exports.getAnnouncementByID = factory.getOne(Announcement);

exports.updateAnnouncement = factory.updateOne(Announcement);

exports.deleteAnnouncement = factory.deleteOne(Announcement);
