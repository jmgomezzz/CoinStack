import { createRankingRouter } from './routes/ranking.js';
import { createRankingController } from './controllers/rankingController.js';
import { createGameRouter } from './routes/games.js';
import { createGameController } from './controllers/gameController.js';
import { createGameService } from './services/gameService.js';
import { createRankingService } from './services/rankingService.js';

export function setupGame(app){
    const rankingService = createRankingService();
    const rankingController = createRankingController(rankingService);
    const rankingRouter = createRankingRouter(rankingController);

    const gameService = createGameService(rankingService);
    const gameController = createGameController(gameService);
    const gameRouter = createGameRouter(gameController);

    app.use('/api/games', gameRouter);
    app.use('/api/ranking', rankingRouter);
}