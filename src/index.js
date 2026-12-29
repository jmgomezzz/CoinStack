import Phaser from 'phaser';
import './textoNitido.js'; //Quita el suavizado de los textos para que se vean como pixel art
import { PreloadScene } from './scenes/PreloadScene.js';
import { GameScene } from './scenes/GameScene.js';
import { HelpScene } from './scenes/HelpScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { SettingsScene } from './scenes/SettingsScene.js';
import { ControlsScene } from './scenes/ControlScene.js';
import { CreditsScene } from './scenes/CreditsScene.js';
import {HUDScene} from './scenes/HUDScene.js';
import { PauseScene } from './scenes/PauseScene.js';
import { GameOverScene } from './scenes/GameOverScene.js';
import { DisconnectionScene } from './scenes/DisconnectionScene.js';



const config = {
    type: Phaser.AUTO,      // WebGL if available; otherwise, Canvas
    width: 320,  //Para la resolucion interna y que cuadren los sprites
    height: 180,
    pixelArt: true, //Para quitar el suavizado q se veia mal
    backgroundColor: '#269163', // el verde de la paleta
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH  //centrado
    },
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 0 },
            debug: false //lo uso para ver las colisiones
        }
    },
    scene: [PreloadScene, MenuScene, HelpScene, GameScene, HUDScene, PauseScene, GameOverScene, SettingsScene, ControlsScene, CreditsScene, DisconnectionScene]   //la primera escena que se ejecuta es PreloadScene, que carga los recursos y luego pasa a MenuScene
};

document.fonts.load('48px Pixel').then(() => {
    const game = new Phaser.Game(config);
});