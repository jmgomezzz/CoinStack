import Phaser from 'phaser';
import { connectionManager } from '../managers/ConnectionManager.js';

export class DisconnectionScene extends Phaser.Scene {

    constructor() {
        super('DisconnectionScene');
    }

    create() {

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

                if (connectionManager.live) {
                    this.mensaje.setText('¡CONEXIÓN RECUPERADA!');

                    // volvemos al menú cuando se recupera la conexión
                    this.time.delayedCall(1000, () => {
                        this.scene.stop();
                        this.scene.start('MenuScene');
                    });
                }
            }
        });
    }
}

