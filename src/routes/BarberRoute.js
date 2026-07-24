import { Router } from "express";
const router = Router()
import BarberController from "../controllers/BarberController"
import LoginRequired from "../middlewares/LoginRequired";

router.get("/barbers", LoginRequired, BarberController.index)

export default router