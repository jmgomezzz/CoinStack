export function createGameService(rankingService) {
    const matches = new Map();

    function addMatch(roomId, p1, p2) {
        if (matches.has(roomId)) {
            return false; //Para duplicados
        }

        const match = {
            id: roomId,
            name: `${p1} vs ${p2}`,
            status: 'playing',
            score1: 0,
            score2: 0,
            winner: null,
            players: [p1, p2]
        };
        matches.set(roomId, match);
        return true;
    }
    function getMatch(roomId) {
        return matches.get(roomId);
    }
    function removeMatch(roomId) {
        return matches.delete(roomId);
    }
    
    function finishMatch(roomId, score1, score2) {
        const match = matches.get(roomId);

        if(!match || match.status === 'finished') {
            return false;
        }

        match.score1 = score1;
        match.score2 = score2;

        let winner = null;
        if (score1 > score2) {
            winner = match.players[0];
        } else if (score2 > score1) {
            winner = match.players[1];
        }
        match.winner = winner;
        match.status = 'finished';

        //Actualizar ranking
        rankingService.updateScore(match.players[0], score1);
        rankingService.updateScore(match.players[1], score2);

        return true;
    }
    function getFinishedMatches() {
        return Array.from(matches.values()).filter(match => match.status === 'finished');
    }

    return {
        addMatch,
        getMatch,
        removeMatch,
        finishMatch,
        getFinishedMatches
    };
}