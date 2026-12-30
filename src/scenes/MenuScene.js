import Phaser from 'phaser';
import { reproducirMusica } from '../audio.js';
import { connectionManager } from '../managers/ConnectionManager.js';

export class MenuScene extends Phaser.Scene {
    constructor() {
        super('MenuScene');
    }

preload() {
    this.load.image('fondo', 'assets/images/menu/fondo.png');
    this.load.image('titulo', 'assets/images/menu/titulo.png');
    this.load.image('boton', 'assets/images/menu/boton.png');
}

    create() {
        //Música del menú (si ya sonaba no se reinicia)
        reproducirMusica(this, 'musica_menu');
        this.input.on('gameobjectdown', () => this.sound.play('clic')); //Sonido al pulsar cualquier botón
        
        //iniciamos comprobaciones de conexion
        connectionManager.start(); //si entramos al menu -> comprobamos si hay conexion con el servidor

        //avisamos cuando se pierde la conexion con el servidor
        connectionManager.onConnectionLost = () => {

        //comprobamos si estamos dentro de una partida
        if (this.scene.isActive('GameScene')) {

            //pausamos la partida y el hud
            this.scene.pause('GameScene');
            this.scene.pause('HUDScene');

            //mostramos la pantalla de desconexion
            this.scene.launch('DisconnectionScene');
        }
    };
        //fondo del menu
        this.add.image(0, 0, 'fondo')
            .setOrigin(0, 0)

            .setDisplaySize(320, 180);

        //titulo del menu
        this.add.image(0, 0, 'titulo')
            .setOrigin(0, 0)
            .setDisplaySize(320, 180);
            
        // Boton JUGAR
    const imagenJugar = this.add.image(81, 60, 'boton')
    .setDisplaySize(140, 28)
    .setInteractive({ useHandCursor: true });

    const localBtn = this.add.text(81, 60, 'JUGAR', {
        fontSize: '16px',
        fontFamily: 'Pixel',
        color: '#ffdb35'
    }).setOrigin(0.5);

        imagenJugar
        .on('pointerover', () => localBtn.setStyle({ color: '#ffffff' }))
        .on('pointerout', () => localBtn.setStyle({ color: '#ffdb35' }))
        .on('pointerdown', () => {

        //comprobamos si hay conexion con el servidor
        if (connectionManager.live) {

            //si hay conexion, iniciamos la partida
            this.scene.start('GameScene');

        } else {

            //si no hay conexion, mostramos un aviso
            const aviso = this.add.text(
                160, 170,
                'NO HAY CONEXIÓN',
                {
                    fontSize: '8px',
                    fontFamily: 'Pixel',
                    color: '#ff3333'
                }
            ).setOrigin(0.5);

            //eliminamos aviso despues de un momento
            this.time.delayedCall(1500, () => {
                aviso.destroy();
            });
        }
    });
        // Boton AYUDA
    const imagenAyuda = this.add.image(81, 90, 'boton')
        .setDisplaySize(140, 28)
        .setInteractive({ useHandCursor: true });

    const ayudaBtn = this.add.text(81, 90, 'AYUDA', {
        fontSize: '16px',
        fontFamily: 'Pixel',
        color: '#ffdb35'
    }).setOrigin(0.5);

    imagenAyuda
        .on('pointerover', () => ayudaBtn.setStyle({ color: '#ffffff' }))
        .on('pointerout', () => ayudaBtn.setStyle({ color: '#ffdb35' }))
        .on('pointerdown', () => this.scene.start('HelpScene'));
           
         // Boton AJUSTES
    const imagenAjustes = this.add.image(81, 120, 'boton')
        .setDisplaySize(140, 28)
        .setInteractive({ useHandCursor: true });

    const ajustesBtn = this.add.text(81, 120, 'AJUSTES', {
        fontSize: '16px',
        fontFamily: 'Pixel',
        color: '#ffdb35'
    }).setOrigin(0.5);

    imagenAjustes
        .on('pointerover', () => ajustesBtn.setStyle({ color: '#ffffff' }))
        .on('pointerout', () => ajustesBtn.setStyle({ color: '#ffdb35' }))
        .on('pointerdown', () => this.scene.start('SettingsScene'));
       
    
    // Boton CREDITOS
    const imagenCreditos = this.add.image(81, 150, 'boton')
        .setDisplaySize(140, 28)
        .setInteractive({ useHandCursor: true });

    const creditosBtn = this.add.text(81, 150, 'CRÉDITOS', {
        fontSize: '16px',
        fontFamily: 'Pixel',
        color: '#ffdb35'
    }).setOrigin(0.5);

    imagenCreditos
        .on('pointerover', () => creditosBtn.setStyle({ color: '#ffffff' }))
        .on('pointerout', () => creditosBtn.setStyle({ color: '#ffdb35' }))
        .on('pointerdown', () => this.scene.start('CreditsScene'));
    
   //estado de conexion:
    this.fondoConexion = this.add.rectangle( //fondo oscuro para el texto de conexion
        265, 18, 105, 28, 0x000000, 0.35
    ).setDepth(100);

    //texto que muestra el estado de conexion
    this.estadoConexion = this.add.text(
        265, 12, 'DESCONECTADO', {
            fontSize: '7px',
            fontFamily: 'Pixel',
            color: '#ff0000'
        }
    ).setOrigin(0.5).setDepth(101);

    //texto que muestra los usuarios conectados
    this.usuariosTexto = this.add.text(
        265, 25, 'USUARIOS: 0', {
            fontSize: '7px',
            fontFamily: 'Pixel',
            color: '#ffffff'
        }
    ).setOrigin(0.5).setDepth(101);

    //actualizamos los indicadores
    this.time.addEvent({
        delay: 500,
        loop: true,
        callback: () => {

            if (connectionManager.live) {
                this.estadoConexion.setText('CONECTADO');
                this.estadoConexion.setColor('#00ff00');
            } else {
                this.estadoConexion.setText('DESCONECTADO');
                this.estadoConexion.setColor('#ff0000');
            }

            this.usuariosTexto.setText(
                'USUARIOS: ' + connectionManager.connected
            );
        }
    });

   
    }
}
