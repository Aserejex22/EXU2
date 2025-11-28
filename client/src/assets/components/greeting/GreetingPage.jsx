import { useState } from 'react';
import GreetingController from '../../greeting/greeting.controller';

export default function GreetingPage() {
    const [name, setName] = useState('');
    const [saludo, setSaludo] = useState('');
    const [response, setResponse] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleGetGreeting = async (e) => {
        e.preventDefault();
        setLoading(true);
        const data = await GreetingController.getGreeting(name);
        if (data && data.success) {
            setResponse(data.data.saludo);
        } else {
            setResponse('Error al obtener el saludo');
        }
        setLoading(false);
    };

    const handlePostGreeting = async (e) => {
        e.preventDefault();
        setLoading(true);
        const data = await GreetingController.postGreeting({ name, saludo });
        if (data && data.success) {
            setResponse(data.data.saludo);
        } else {
            setResponse('Error al enviar el saludo');
        }
        setLoading(false);
    };

    return (
        <div style={{ maxWidth: '600px', margin: '40px auto', padding: '20px' }}>
            <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Generador de Saludos</h2>

            {/* Formulario GET */}
            <form onSubmit={handleGetGreeting} style={{ marginBottom: '30px' }}>
                <h5>Obtener Saludo Simple</h5>
                <label>Nombre (opcional)</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ingresa tu nombre"
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <button type="submit" disabled={loading} style={{ padding: '8px 16px' }}>
                    Obtener Saludo
                </button>
            </form>

            <hr style={{ margin: '30px 0' }} />

            {/* Formulario POST */}
            <form onSubmit={handlePostGreeting}>
                <h5>Crear Saludo Personalizado</h5>
                <label>Nombre</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ingresa tu nombre"
                    required
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <label>Saludo Personalizado</label>
                <input
                    type="text"
                    value={saludo}
                    onChange={(e) => setSaludo(e.target.value)}
                    placeholder="Ej: Buenos días, Buenas tardes"
                    required
                    style={{ width: '100%', padding: '8px', marginBottom: '10px' }}
                />
                <button type="submit" disabled={loading} style={{ padding: '8px 16px', backgroundColor: '#28a745', color: 'white', border: 'none' }}>
                    Enviar Saludo
                </button>
            </form>

            {/* Respuesta */}
            {response && (
                <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#d1ecf1', border: '1px solid #bee5eb', borderRadius: '4px' }}>
                    <h5>Respuesta del Servidor:</h5>
                    <p>{response}</p>
                </div>
            )}
        </div>
    );
}