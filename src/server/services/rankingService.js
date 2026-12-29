export function createRankingService() {
    const  bestScores = new Map();
    function updateScore(player, score) {
        if (!bestScores.has(player) || score > bestScores.get(player)) {
            bestScores.set(player, score);
        }
    }

    function getPlayerScore(player) {
        return bestScores.get(player) || 0;
    }

    function getRanking() {
        return Array.from(bestScores.entries()).sort((a, b) => b[1] - a[1]);
    }

    return {
        getRanking,
        updateScore,
        getPlayerScore
    };
}