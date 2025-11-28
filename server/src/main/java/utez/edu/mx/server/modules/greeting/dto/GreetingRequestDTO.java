package utez.edu.mx.server.modules.greeting.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
public class GreetingRequestDTO {
    private String name;
    private String saludo;
}
