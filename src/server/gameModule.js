import { createRankingRouter } from './routes/ranking.js';
import { createRankingController } from './controllers/rankingController.js';
import { createGameRouter } from './routes/games.js';
import { createGameController } from './controllers/gameController.js';
import { createGameService } from './services/gameService.js';
import { createRankingService } from './services/rankingService.js';
import { createConnectionRouter } from './routes/connections.js';
import { createConnectionController } from './controllers/connectionController.js';
import { createConnectionService } from './services/connectionService.js';
import { createUserRouter } from './routes/users.js';
import { createUserController } from './controllers/userController.js';
import { createUserService } from './services/userService.js';

export function setupGame(app){
    const rankingService = createRankingService();
    const rankingController = createRankingController(rankingService);
    const rankingRouter = createRankingRouter(rankingController);

    const gameService = createGameService(rankingService);
    const gameController = createGameController(gameService);
    const gameRouter = createGameRouter(gameController);

    const connectionService = createConnectionService();
    const connectionController = createConnectionController(connectionService);
    const connectionRouter = createConnectionRouter(connectionController);

    const userService = createUserService();
    const userController = createUserController(userService);
    const userRouter = createUserRouter(userController);
    console.log('Rutas internas de usuarios:',
        userRouter.stack.map(r => r.route?.path)
    );

    // Comprobar cada 3 segundos si hay clientes inactivos
    setInterval(() => {
        connectionService.removeInactiveUsers();
    }, 3000);

    app.use('/api/games', gameRouter);
    app.use('/api/ranking', rankingRouter);
    app.use('/api/connected', connectionRouter);
    app.use('/api/users', userRouter);
    console.log('Rutas de usuarios registradas correctamente');
}