import db from "../db/connection.js"

export const index = () => db.query("SELECT * FROM marca")

export const show = (id) => db.query("SELECT * FROM marca WHERE id = ?", [id])

export const create = (nome) => db.query("INSERT INTO marca (nome) VALUES (?)", [nome])

export const update = (nome, id) => db.query("UPDATE marca SET nome = ? WHERE id = ?", [nome, id])

export const destroy = (id) => db.query("DELETE FROM marca WHERE id = ?", [id])