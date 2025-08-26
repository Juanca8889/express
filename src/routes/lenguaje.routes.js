import { Router } from "express";
import { methods as LanguageControllers } from "../controller/language.controllers";

const router = Router();

router.get("/", LanguageControllers.getLanguages);

router.post("/", LanguageControllers.addLanguage);

export default router;
