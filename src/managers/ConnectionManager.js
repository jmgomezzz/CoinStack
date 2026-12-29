
import { ApiManager } from './ApiManager.js';

export class ConnectionManager {

    constructor() {
        //indica si el servidor está disponible
        this.live = false;

        // numero de usuarios conectados
        this.connected = 0;

        //identificador único de esta sesión
        this.sessionId = Date.now().toString();

        //temporizador para comprobar la conexión
        this.interval = null;
    }

    //comprueba si podemos comunicarnos con el servidor
    async checkConnection() {

        try {
            const data = await ApiManager.post(
                '/api/connected',
                { sessionId: this.sessionId }
            );

            //si recibimos respuesta-> el servidor está disponible
            this.live = true;

            //actualizamos el número de usuarios conectados
            this.connected = data.connected;

        } catch (error) {

            //si falla la peticion, consideramos que no hay conexión
            this.live = false;

            console.error('No se puede conectar con el servidor');
        }
    }

    //comienza las comprobaciones periodicas
    start() {

        if (this.interval !== null) {
            return;
        }

        this.checkConnection();

        //comprueba la conexion cada 3 segundos
        this.interval = setInterval(() => {
            this.checkConnection();
        }, 3000);
    }

    //detiene las comprobaciones
    stop() {

        if (this.interval !== null) {
            clearInterval(this.interval);
            this.interval = null;
        }
    }
}

//creamos una sola instancia para todo el juego
export const connectionManager = new ConnectionManager();
