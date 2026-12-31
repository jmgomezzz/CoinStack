
export function createConnectionService() {

    //almacena las sesiones y la ultima vez que se comunicaron
    const connectedUsers = new Map();

    //registra o actualiza la actividad de un cliente
    function updateConnection(sessionId) {

        //si es una sesion nueva-> mostramos el mensaje de conexion
        if (!connectedUsers.has(sessionId)) {
            console.log(`Cliente conectado: ${sessionId}`);
        }

        connectedUsers.set(sessionId, Date.now());

        return connectedUsers.size;
    }

    //elimina los clientes que llevan demasiado tiempo inactivos
    function removeInactiveUsers() {
        const now = Date.now();
        const INACTIVE_TIME = 10000;

        for (const [sessionId, lastActivity] of connectedUsers) {
            if (now - lastActivity > INACTIVE_TIME) {
                connectedUsers.delete(sessionId);
                console.log(`Cliente desconectado: ${sessionId}`);
            }
        }
    }

    //devuelve el numero de clientes conectados
    function getConnectedUsers() {
        return connectedUsers.size;
    }

    return {
        updateConnection,
        removeInactiveUsers,
        getConnectedUsers
    };
}
