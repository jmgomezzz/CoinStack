export function createUserController(userService) {

    async function registerUser(req, res) {
        console.log('Se ha recibido una petición de registro');
        
        try {
            const result = await userService.registerUser(req.body);

            if (result.error) {
                return res.status(result.status).json({ error: result.error });
            }

            return res.status(result.status).json(result.user);

        } catch (error) {
            console.error('Error al registrar usuario:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

    async function loginUser(req, res) {
        try {
            const result = await userService.loginUser(req.body);

            if (result.error) {
                return res.status(result.status).json({ error: result.error });
            }

            return res.status(result.status).json(result.user);

        } catch (error) {
            console.error('Error al iniciar sesión:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

    async function getUser(req, res) {
        try {
            const user = await userService.getUserById(req.params.id);

            if (!user) {
                return res.status(404).json({ error: 'Usuario no encontrado' });
            }

            return res.status(200).json(user);

        } catch (error) {
            console.error('Error al consultar usuario:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

    async function updateUser(req, res) {
        try {
            const result = await userService.updateUser(req.params.id, req.body);

            if (result.error) {
                return res.status(result.status).json({ error: result.error });
            }

            return res.status(result.status).json(result.user);

        } catch (error) {
            console.error('Error al actualizar usuario:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

    async function deleteUser(req, res) {
        try {
            const result = await userService.deleteUser(req.params.id);

            if (result.error) {
                return res.status(result.status).json({ error: result.error });
            }

            return res.status(result.status).json(result.user);

        } catch (error) {
            console.error('Error al eliminar usuario:', error);
            return res.status(500).json({ error: 'Error interno del servidor' });
        }
    }

    return {
        registerUser,
        loginUser,
        getUser,
        updateUser,
        deleteUser
    };
}
