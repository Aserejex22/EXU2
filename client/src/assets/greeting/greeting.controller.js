const GreetingController = {};
const ENV = import.meta.env;

// Ejemplo: http://localhost:8080/api/greeting
const API_URL = `${ENV.VITE_API_PROTOCOL}://${ENV.VITE_API_HOST}:${ENV.VITE_API_PORT}${ENV.VITE_API_BASE}/greeting`;

GreetingController.getGreeting = async (name = "") => {
    try {
        const url = name ? `${API_URL}?name=${encodeURIComponent(name)}` : `${API_URL}`;
        const res = await fetch(url, {
            method: 'GET',
            headers: { 
                'Accept': 'application/json' 
            },
        });

        if (!res.ok) {
            console.error('getGreeting: response not ok', res.status, await res.text());
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log('Saludo obtenido:', data);
        return data;
    } catch (error) {
        console.error('Error al obtener el saludo:', error);
    }
};


GreetingController.postGreeting = async (greetingData) => {
    try {
        const res = await fetch(`${API_URL}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
            },
            body: JSON.stringify(greetingData),
        });

        if (!res.ok) {
            console.error('postGreeting: response not ok', res.status, await res.text());
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        console.log('Saludo personalizado creado:', data);
        return data;
    } catch (error) {
        console.error('Error al enviar el saludo:', error);
    }
};

export default GreetingController;