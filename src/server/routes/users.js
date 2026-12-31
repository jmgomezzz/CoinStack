import express from 'express';

export function createUserRouter(userController) {
    const router = express.Router();

    router.use((req, res, next) => {
        console.log('PETICIÓN RECIBIDA EN USERS:', req.method, req.url);
        next();
    });

    //registrar un usuario
    router.post('/register', userController.registerUser);

    //iniciar sesion
    router.post('/login', userController.loginUser);

    //consultar un usuario
    router.get('/:id', userController.getUser);

    //actualizar un usuario
    router.put('/:id', userController.updateUser);

    //eliminar un usuario
    router.delete('/:id', userController.deleteUser);

    return router;
}
