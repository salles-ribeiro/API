import { Router } from "express"
import * as marcaController from "../controllers/marcaController.js"

const router = Router()

router.get("/marca", marcaController.index)
router.get("/marca/:id", marcaController.show)
router.post("/marca", marcaController.create)
router.put("/marca/:id", marcaController.update)
router.delete("/marca/:id", marcaController.destroy)

export default router