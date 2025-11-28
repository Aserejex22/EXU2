package utez.edu.mx.server.modules.greeting.service;

import org.springframework.stereotype.Service;

@Service
public class GreetingService {

    public String generateGreeting(String name) {
        if (name == null || name.trim().isEmpty()) {
            return "Hola ¿Cómo estás?";
        }
        return String.format("¡Hola %s! ¿Cómo estás?", name);
    }

    public String generateCustomGreeting(String name, String saludo) {
        if (name == null || name.trim().isEmpty()) {
            return saludo != null ? saludo : "¡Hola!";
        }
        if (saludo == null || saludo.trim().isEmpty()) {
            return String.format("¡Hola %s!", name);
        }
        return String.format("%s %s!", saludo, name);
    }
}
