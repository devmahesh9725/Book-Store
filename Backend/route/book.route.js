import express from "express";
import { getBook, NotgetBook } from "../controller/book.controller.js";

const router = express.Router();

router.get("/", getBook);
router.get("/", NotgetBook);

export default router;