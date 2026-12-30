export class ApiManager {

    // realiza una petición al servidor
    static async request(url, method = 'GET', data = null) {

    const controller = new AbortController();

    // establecemos un tiempo máximo de espera de 5 segundos
    const timeout = setTimeout(() => controller.abort(), 5000);

    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json'
            },
            signal: controller.signal
        };

        // si enviamos información, la convertimos a JSON
        if (data !== null) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(url, options);

        // comprobamos si la petición ha fallado
        if (!response.ok) {
            throw new Error('Error del servidor: ' + response.status);
        }

        // si el servidor no devuelve contenido
        if (response.status === 204) {
            return null;
        }

        return await response.json();

    } catch (error) {
        console.error('Error de comunicación:', error);
        throw error;

    } finally {
        // eliminamos el temporizador
        clearTimeout(timeout);
    }
}
    static get(url) {
        return this.request(url, 'GET'); // pide informacion al servidor
    }
     static post(url, data) {
        return this.request(url, 'POST', data); // envia informacion al servidor
    }
    static put(url, data) {
        return this.request(url, 'PUT', data); // actualiza informacion en el servidor
    }
    static delete(url) {
        return this.request(url, 'DELETE'); // elimina informacion del servidor
    }

}

//hola