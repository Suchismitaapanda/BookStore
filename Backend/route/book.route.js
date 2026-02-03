import express from "express";
import { getBook,addBook} from "../controller/book.controller.js";

const router = express.Router();

router.get("/api/getbook", getBook);
router.post("/api/book", addBook);
export default router;