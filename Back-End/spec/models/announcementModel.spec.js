const mongoose = require("mongoose");
const Announcement = require("../../models/announcement");

beforeAll(async () => {
  await mongoose.connect("mongodb://127.0.0.1:27017/test-db-anyware", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
});

afterEach(async () => {
  await Announcement.deleteMany();
});

afterAll(async () => {
  await mongoose.connection.close();
});

describe("Announcement Model", () => {
  it("should be invalid if title is empty", async () => {
    const ann = new Announcement({ content: "Test content" });

    try {
      await ann.validate();
      fail("Expected validation to fail but it passed.");
    } catch (err) {
      expect(err.errors.title).toBeDefined();
    }
  });

  it("should save successfully when all required fields are provided", async () => {
    const ann = new Announcement({
      title: "Test title",
      content: "Test content",
    });

    const saved = await ann.save();

    expect(saved._id).toBeDefined();
    expect(saved.title).toBe("Test title");
    expect(saved.content).toBe("Test content");
    expect(saved.createdAt).toBeDefined();
  });
});
