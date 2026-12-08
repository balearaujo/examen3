import  type { Request, Response } from "express";
import { Offer } from "../models/index.ts";
//recibe name y discount percentage, genera codigo con la utilidad existente y guarda la oferta con
//is used en false y 201 cuando esta creada 
//400 si falta un campo o no tiene un valor requerido

export class OfferController {
    public async createOffer(req: Request, res: Response) {
        try {
        const { name, discountPercentage} = req.body;
        if (!name || !discountPercentage){
            return res.status(400).json({message: "Debes llenar todos los campos"})
        }
        const user = await Offer.create({ name, discountPercentage, isUsed: false, /*code: await CodeGenerator(Code)*/});
        res.status(201).json({ message: 'offer created',});
        } catch (error) {
            console.log(error)
            res.status(500).json({message: 'internal server error'});
        }
    }

    public async getAllOfferss(req: Request, res: Response) {
        try {
            const offer = await Offer.findAll({where:{isUsed}});
            const id = Number(req.params.id);
            if (!offer){
                return res.status(404).json(offer);
            }
            res.status(200).json(offer.map(u => id)); //hacia ascendente
            } catch (error) {
            console.log(error);
            res.status(500).json({message: "Error interno"});
        }
    }
}

