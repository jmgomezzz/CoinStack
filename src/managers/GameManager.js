export class GameManager {
    constructor() {
        this.currentMatch = null;
    }



    async addMatch(roomId, player1, player2) {
        try {
            const response = await fetch('/api/games', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ roomId, p1: player1, p2: player2 })
            });
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const match = await this.getMatch(roomId);
            return match !== null;

        } catch (error) {
            console.error('Error al agregar la partida:', error);
            return false;
        }
    }
    async getMatch(roomId) {
        try {
            const response = await fetch(`/api/games/${encodeURIComponent(roomId)}`);
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();
            this.currentMatch = data;
            return data;
        } catch (error) {
            console.error('Error al obtener la partida:', error);
            return null;
        }
    }

    async finishMatch(roomId, score1, score2) {
        try {
            const response = await fetch(`/api/games/${encodeURIComponent(roomId)}/result`, {
                method: 'PUT',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ score1, score2 })
            });
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            const data = await response.json();
            this.currentMatch = data.match;
            return true;
        } catch (error) {
            console.error('Error al finalizar la partida:', error);
            return false;
        }
    }

    async removeMatch(roomId) {
        try {
            const response = await fetch(`/api/games/${encodeURIComponent(roomId)}`, {
                method: 'DELETE'
            });
            if (!response.ok) {
                throw new Error(`Error HTTP: ${response.status}`);
            }
            if (this.currentMatch?.id === String(roomId)) {
                this.currentMatch = null;
            }
            return true;
        } catch (error) {
            console.error('Error al eliminar la partida:', error);
            return false;
        }
    }
}
export const gameManager = new GameManager();
