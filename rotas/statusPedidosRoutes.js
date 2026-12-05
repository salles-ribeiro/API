import { Router } from "express"
import * as statusPedidosController from "../controllers/statusPedidosController.js"

const router = Router()

router.get("/marca", statusPedidosController.index)
router.get("/marca/:id", statusPedidosController.show)
router.post("/marca", statusPedidosController.create)
router.put("/marca/:id", statusPedidosController.update)
router.delete("/marca/:id", statusPedidosController.destroy)

export default router