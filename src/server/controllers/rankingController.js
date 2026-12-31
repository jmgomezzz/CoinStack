export function createRankingController(rankingService) {

    function getRanking(req, res) {
        const ranking = rankingService.getRanking();
        return res.status(200).json(ranking);
    }

    function getPlayerScore(req, res) {
        const player = req.params.player;
        const score = rankingService.getPlayerScore(player);
        return res.status(200).json({ player, score });
    }


    return {
        getRanking, 
        getPlayerScore
    };
}