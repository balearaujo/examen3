import { Router } from "express";
import { OfferController } from "../controllers/offers.controllers.ts";
//un post de api/v1/offers con esa misma ruta 
export class OfferRoutes {
    static get router(): Router {
        const router = Router();
        const authController = new OfferController();

        router.post('/', authController.createOffer);
        router.get('/', authController.getAllOfferss);

        return router;
    }
}
