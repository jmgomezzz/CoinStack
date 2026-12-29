export function createGameService() {
    const matches = new Map();

    function addMatch(roomId, match) {
        if (matches.has(roomId)) {
            return false; //Para duplicados
        }

        matches.set(roomId, match);
        return true;
    }
    function getMatch(roomId) {
        return matches.get(roomId);
    }
    function removeMatch(roomId) {
        return matches.delete(roomId);
    }

    return {
        addMatch,
        getMatch,
        removeMatch
    };
}