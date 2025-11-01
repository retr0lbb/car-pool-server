import { Schema } from "mongoose"
import {client} from "../client"


const ProprietarioSchema = new Schema({
    nome: { type: String, required: true },
    cpf: { type: String, required: true, unique: true },
    veiculos: [{ placa: String, ano: Number, mensalidade: Number }],
}, {collection: 'proprietario'});

const Proprietarios = client.model("proprietario", ProprietarioSchema)

export { Proprietarios }