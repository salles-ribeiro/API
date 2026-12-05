import * as statusPedidoRepository from "../repositories/statusPedidoRepository.js"

export const index = async (req, res) => {
    const [marcas] = await statusPedidoRepository.index()
    res.status(200).json(marcas)
}

export const show = async (req, res) => {
    const [marcas] = await statusPedidoRepository.show(req.params.id)
    if (marcas.length === 0) {
        return res.status(404).json({ message: "marca não encontrada" })
    }
    res.status(200).json(marcas[0])
}

export const create = async (req, res) => {
    const { nome } = req.body
    const [resultado] = await statusPedidoRepository.create(nome)
    res.status(200).json({ message: "marca criada com sucesso", id: resultado.insertId })
}

export const update = async (req, res) => {
    const { nome } = req.body
    const [resultado] = await statusPedidoRepository.update(nome, req.params.id)
    if (resultado.affectedRows === 0) {
        return res.status(404).json({ message: "marca não encontrada" })
    }
    res.status(200).json({ message: "marca atualizada com sucesso" })
}

export const destroy = async (req, res) => {
    const [resultado] = await statusPedidoRepository.destroy(req.params.id)
    if (resultado.affectedRows === 0) {
        return res.status(404).json({ message: "marca não encontrada" })
    }
    res.status(200).json({ message: "marca deletada com sucesso" })
}
