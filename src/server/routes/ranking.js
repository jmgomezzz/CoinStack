import express from 'express';

export function createRankingRouter(rankingController){
    const router = express.Router();

    router.get('/', rankingController.getRanking);
    router.get('/:player', rankingController.getPlayerScore);

    return router;
}