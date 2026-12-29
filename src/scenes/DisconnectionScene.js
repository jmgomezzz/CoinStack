import Phaser from 'phaser';
import { connectionManager } from '../managers/ConnectionManager.js';

export class DisconnectionScene extends Phaser.Scene {

    constructor() {
        super('DisconnectionScene');
    }

    create() {

        //indica si ya hemos empezado el proceso de recuperación
        this.recoveryStarted = false;

        //fondo oscuro
        this.add.rectangle(
            0, 0, 320, 180, 0x000000, 0.85
        ).setOrigin(0, 0).setDepth(100);

        //titulo
        this.add.text(160, 55, 'SIN CONEXIÓN', {
            fontSize: '16px',
            fontFamily: 'Pixel',
            color: '#ff3333'
        }).setOrigin(0.5).setDepth(101);

        //mensaje informativo
        this.add.text(
            160, 85,
            'Se ha perdido la conexión\ncon el servidor.',
            {
                fontSize: '8px',
                fontFamily: 'Pixel',
                color: '#ffffff',
                align: 'center',
                lineSpacing: 8
            }
        ).setOrigin(0.5).setDepth(101);

        //mensaje de espera
        this.mensaje = this.add.text(
            160, 125,
            'RECONECTANDO...',
            {
                fontSize: '9px',
                fontFamily: 'Pixel',
                color: '#ffdb35'
            }
        ).setOrigin(0.5).setDepth(101);

        //comprobamos si se ha recuperado la conexion
        this.time.addEvent({
            delay: 500,
            loop: true,
            callback: () => {

                if (connectionManager.live && !this.recoveryStarted) {

                    //evitamos repetir el proceso de recuperacion
                    this.recoveryStarted = true;

                    this.mensaje.setText('¡CONEXIÓN RECUPERADA!');

                    //esperamos un momento antes de volver al menu
                    this.time.delayedCall(1000, () => {

                        //detenemos la partida que estaba pausada
                        this.scene.stop('GameScene');

                        //cerramos la pantalla de desconexion
                        this.scene.stop();

                        //volvemos al menu
                        this.scene.start('MenuScene');
                    });
                }
            }
        });
    }
}
