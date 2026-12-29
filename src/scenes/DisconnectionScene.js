import Phaser from 'phaser';

export class DisconnectionScene extends Phaser.Scene {

    constructor() {
        super('DisconnectionScene');
    }

    create() {

        //fondo oscuro
        this.add.rectangle(
            0, 0, 320, 180, 0x000000, 0.85
        ).setOrigin(0, 0);

        //titulo
        this.add.text(160, 55, 'SIN CONEXIÓN', {
            fontSize: '16px',
            fontFamily: 'Pixel',
            color: '#ff3333'
        }).setOrigin(0.5);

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
        ).setOrigin(0.5);

        //mensaje espera
        this.add.text(
            160, 125,
            'RECONECTANDO...',
            {
                fontSize: '9px',
                fontFamily: 'Pixel',
                color: '#ffdb35'
            }
        ).setOrigin(0.5);
    }
}
