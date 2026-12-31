export function createConnectionController(connectionService) {

    function checkConnection(req, res) {
        const { sessionId } = req.body;

        if (!sessionId) {
            return res.status(400).json({
                error: 'Falta el identificador de sesión'
            });
        }

        const connected = connectionService.updateConnection(sessionId);

        return res.status(200).json({ connected });
    }

    return {
        checkConnection
    };
}