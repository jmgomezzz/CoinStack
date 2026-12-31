import express from 'express';

export function createConnectionRouter(connectionController) {
    const router = express.Router();

    router.post('/', connectionController.checkConnection);

    return router;
}