import db from "../db/connection.js"

export const index = () => db.query("SELECT * FROM status_pedido")

export const show = (id) => db.query("SELECT * FROM status_pedido WHERE id = ?", [id])

export const create = (nome) => db.query("INSERT INTO status_pedido (nome) VALUES (?)", [nome])

export const update = (nome, id) => db.query("UPDATE status_pedido SET nome = ? WHERE id = ?", [nome, id])

export const destroy = (id) => db.query("DELETE FROM status_pedido WHERE id = ?", [id])