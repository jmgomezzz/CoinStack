import { ApiManager } from './ApiManager.js';

export class ConnectionManager {

    constructor() {
        //indica si el servidor esta disponible
        this.live = false;

        // numero de usuarios conectados
        this.connected = 0;

        //identificador único de esta sesion
        this.sessionId = Date.now().toString();

        //temporizador para comprobar la conexión
        this.interval = null;
        //indica si ya hay comprobacion en marcha
        this.checking = false;

        //indica si alguna vez hemos conseguido conectar
        this.hasConnectedOnce = false;

        //avisa cuando se pierde la conexion
        this.onConnectionLost = null;
    }

    // comprueba si podemos comunicarnos con el servidor
    async checkConnection() {

        //si hay una peticion en marcha -> no iniciamos otra
        if (this.checking) return;

        this.checking = true;

        try {
            const data = await ApiManager.post(
                '/api/connected',
                { sessionId: this.sessionId }
            );

            //si recibimos respuesta -> el servidor esta disponible
            this.live = true;

            //recordamos que ya hemos conseguido conectar
            this.hasConnectedOnce = true;

            //actualizamos el número de usuarios conectados
            this.connected = data.connected ?? 0;

        } catch (error) {

            //comprobamos si antes estabamos conectados
            const estabaConectado = this.live;

            //si falla la petición, consideramos que no hay conexión
            this.live = false;

            //avisamos si hemos perdido una conexion anterior
            if (estabaConectado && this.hasConnectedOnce) {

                if (this.onConnectionLost) {
                    this.onConnectionLost();
                }
            }

            console.error('No se puede conectar con el servidor');

        } finally {

            //permitimos realizar siguiente comprobacion
            this.checking = false;
        }
    }

    //comienza las comprobaciones periódicas
    start() {

        if (this.interval !== null) {
            return;
        }

        this.checkConnection();

        //comprueba la conexión cada 3 segundos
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
