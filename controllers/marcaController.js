import * as marcaRepository from "../repositories/marcaRepository.js"

export const index = async (req, res) => {
    const [statusPedido] = await marcaRepository.index()
    res.status(200).json(statusPedido)
}

export const show = async (req, res) => {
    const [statusPedido] = await marcaRepository.show(req.params.id)
    if (statusPedido.length === 0) {
        return res.status(404).json({ message: "Status de pedido não encontrada" })
    }
    res.status(200).json(statusPedido[0])
}

export const create = async (req, res) => {
    const { nome } = req.body
    const [resultado] = await marcaRepository.create(nome)
    res.status(200).json({ message: "Status de pedido criada com sucesso", id: resultado.insertId })
}

export const update = async (req, res) => {
    const { nome } = req.body
    const [resultado] = await marcaRepository.update(nome, req.params.id)
    if (resultado.affectedRows === 0) {
        return res.status(404).json({ message: "Status de pedido não encontrada" })
    }
    res.status(200).json({ message: "Status de pedido atualizada com sucesso" })
}

export const destroy = async (req, res) => {
    const [resultado] = await marcaRepository.destroy(req.params.id)
    if (resultado.affectedRows === 0) {
        return res.status(404).json({ message: "Status de pedido não encontrada" })
    }
    res.status(200).json({ message: "Status de pedido deletada com sucesso" })
}
