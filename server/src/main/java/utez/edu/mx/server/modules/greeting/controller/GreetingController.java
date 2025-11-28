package utez.edu.mx.server.modules.greeting.controller;

import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import utez.edu.mx.server.modules.greeting.dto.GreetingRequestDTO;
import utez.edu.mx.server.modules.greeting.dto.GreetingResponseDTO;
import utez.edu.mx.server.modules.greeting.service.GreetingService;
import utez.edu.mx.server.utils.APIResponse;

@RestController
@RequestMapping("/api/greeting")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class GreetingController {

    private final GreetingService greetingService;

    @GetMapping
    public ResponseEntity<APIResponse<GreetingResponseDTO>> getGreeting(
            @RequestParam(required = false) String name) {
        String greeting = greetingService.generateGreeting(name);
        GreetingResponseDTO response = new GreetingResponseDTO(greeting);
        return ResponseEntity.ok(APIResponse.success("Saludo generado", response));
    }

    @PostMapping
    public ResponseEntity<APIResponse<GreetingResponseDTO>> postGreeting(
            @RequestBody GreetingRequestDTO request) {
        String greeting = greetingService.generateCustomGreeting(
                request.getName(),
                request.getSaludo()
        );
        GreetingResponseDTO response = new GreetingResponseDTO(greeting);
        return ResponseEntity.ok(APIResponse.success("Saludo personalizado generado", response));
    }
}
