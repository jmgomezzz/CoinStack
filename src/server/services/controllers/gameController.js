export function createGameController(gameService){

    function getMatch(req, res){
        const roomId = req.params.roomId;
        const match = gameService.getMatch(roomId);

        if(!match){
            return res.status(404).json({ error: 'Partida no encontrada' }); //Si no existe la partida devolvemos un 404
        }

        res.json(match);
    }

    function addMatch(req, res){
        const { roomId, p1, p2 } = req.body;
        const stringId = String(roomId);
    

        if(!roomId || !p1 || !p2){
            return res.status(400).json({ error: 'Faltan parámetros' });
        }

        const created = gameService.addMatch(stringId, p1, p2);

        if(!created){
            return res.status(409).json({ error: 'Partida ya existe' }); //Si ya existe la partida devolvemos un 409
        }

        return res.status(201).json({ message: 'Partida creada' });
    }

    function finishMatch(req, res){
        const roomId = req.params.roomId;
        const { score1, score2 } = req.body;

        if(!Number.isInteger(score1) || !Number.isInteger(score2) || score1 < 0 || score2 < 0){
            return res.status(400).json({ error: 'Puntuaciones inválidas' });
        }

        const match = gameService.getMatch(roomId);

        if(!match){
            return res.status(404).json({ error: 'Partida no encontrada' });
        }

        if(match.status === 'finished'){
            return res.status(409).json({ error: 'Partida ya finalizada' });
        }

        gameService.finishMatch(roomId, score1, score2);

        return res.status(200).json({ message: 'Partida finalizada', match });
    }

    function removeMatch(req, res){
        const roomId = req.params.roomId;
        const match = gameService.getMatch(roomId);
        if(match && match.status === 'finished'){
            return res.status(409).json({ error: 'No se puede eliminar una partida finalizada' });
        }
        const removed = gameService.removeMatch(roomId);

        if(!removed){
            return res.status(404).json({ error: 'Partida no encontrada' });
        }

        return res.status(204).send();
    }

    return {
        getMatch,
        addMatch,
        finishMatch,
        removeMatch
    };
}
