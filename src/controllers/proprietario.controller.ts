import express from "express"
import {Proprietarios} from "../db/schemas/proprietario.schema"

const router = express.Router();

router.get("/", async (req, res) => {
    try {
        const proprietarios = await Proprietarios.find()

        res.status(200).json({proprietarios})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({error})
    }

})

router.post("/", async(req, res) => {
    try {
        const {nome, cpf, veiculos} = req.body;

        const newProprietario = new Proprietarios({nome, cpf, veiculos})

        await newProprietario.save();

        res.status(201).json({message: "Proprietario cadastrado com sucesso"})

    } catch (error) {
        console.log(error)
        res.status(500).send({error})
    }
})


router.get("/:id", async (req, res) => {
    try {
        const proprietarios = await Proprietarios.findById(req.params.id)
        
        if(!proprietarios){
            return res.status(404).json({message: "Proprietario nao encontrado"})
        }
        
        res.status(200).json({proprietarios})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({error})
    }

})

router.delete("/:id", async (req, res) => {
    try {
        await Proprietarios.findByIdAndDelete(req.params.id)
        res.status(200).json({message: "Proprietario excluido com sucesso"})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({error})
    }
})

router.put("/:id", async (req, res) => {
    try {
        const {nome, cpf, veiculos} = req.body;

        await Proprietarios.findByIdAndUpdate(req.params.id, {nome, cpf, veiculos})
        res.status(200).json({message: "Proprietario Atualizado com sucesso"})
        
    } catch (error) {
        console.log(error)
        res.status(500).send({error})
    }
})


export { router }