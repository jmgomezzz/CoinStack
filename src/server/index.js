import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { setupGame } from './gameModule.js';

const app = express();
const PORT = 8000;

//obtener ruta de la carpeta raiz del proyecto
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, '../../');

// Permitir recibir datos JSON en las peticiones
app.use(express.json());

// Registrar las peticiones recibidas por el servidor
app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
    next();
});

// Configurar rutas del juego
setupGame(app);


//servir los archivos del juego Phaser
app.use(express.static(path.join(rootDir, 'dist')));

//iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor CoinStack escuchando en el puerto ${PORT}`);
});
