import request from "supertest";
import app from "../src/index";

describe("Hello API", () => {
  describe("GET /hello", () => {
    it("should return hello world", async () => {
      const response = await request(app).get("/hello");

      expect(response.status).toBe(200);

      expect(response.body).toEqual({
        message: "Hello, world!",
      });
    });
  });

  describe("GET /hello/:username", () => {
    it("should return hello john from params", async () => {
      const response = await request(app).get("/hello/john");

      expect(response.status).toBe(200);

      expect(response.body).toEqual({
        message: "Hello, john!",
      });
    });

    it("should work with numeric username", async () => {
      const response = await request(app).get("/hello/123");

      expect(response.status).toBe(200);

      expect(response.body).toEqual({
        message: "Hello, 123!",
      });
    });

    it("should work 400 if username is not provided", async () => {
      const response = await request(app).get("/hello/");

      expect(response.status).toBe(400);

      expect(response.body).toEqual({
        message: "Username is required",
      });
    });
  });

  describe("POST /hello", () => {
    it("should return hello john from body", async () => {
      const response = await request(app).post("/hello").send({
        username: "john",
      });

      expect(response.status).toBe(200);

      expect(response.body).toEqual({
        message: "Hello, john!",
      });
    });

    it("should return 400 if username is missing", async () => {
      const response = await request(app).post("/hello").send({});

      expect(response.status).toBe(400);

      expect(response.body).toEqual({
        message: "Username is required",
      });
    });

    it("should return 400 if username is empty string", async () => {
      const response = await request(app).post("/hello").send({
        username: "",
      });

      expect(response.status).toBe(400);

      expect(response.body).toEqual({
        message: "Username is required",
      });
    });

    it("should return 400 if username is null", async () => {
      const response = await request(app).post("/hello").send({
        username: null,
      });

      expect(response.status).toBe(400);

      expect(response.body).toEqual({
        message: "Username is required",
      });
    });
  });
});
