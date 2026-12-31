import express from 'express';


export function createGameRouter(gameController){
    const router = express.Router();

    router.get('/:roomId', gameController.getMatch);
    router.post('/', gameController.addMatch);
    router.put('/:roomId/result', gameController.finishMatch);
    router.delete('/:roomId', gameController.removeMatch);


    return router;
}