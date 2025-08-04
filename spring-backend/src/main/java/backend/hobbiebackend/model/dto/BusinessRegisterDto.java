package backend.hobbiebackend.model.dto;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class BusinessRegisterDto {
    private String username;
    private String businessName;
    private String address;
    private String email;
    private String password;

}
