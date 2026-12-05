import express from "express"
import marcaRoutes from "./rotas/marcaRoutes.js"
import statusPedidosRoutes from "./rotas/statusPedidosRoutes.js"

const app = express();
const PORT = 3000;

app.use(express.json());
app.use("/marca", marcaRoutes);
app.use("/status_pedido", statusPedidosRoutes);

app.listen(PORT, () => {
    console.log(`Aplicacão rodando na porta ${PORT}`);
});

