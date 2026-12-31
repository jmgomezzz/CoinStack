export class RankingManager {
    constructor(){
        this.ranking = [];
        this.playerScore = 0;
    }

    async fetchRanking() {
        try {
            const response = await fetch('/api/ranking');
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();

            this.ranking = data;
        } catch (error) {
            console.error('Error al obtener el ranking:', error);
        }
    }
    async fetchPlayerScore(player) {
        try {
            const response = await fetch(`/api/ranking/${encodeURIComponent(player)}`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();

            this.playerScore = data.score;
        } catch (error) {
            console.error('Error al obtener la puntuación del jugador:', error);
        }
    }
}

export const rankingManager = new RankingManager();