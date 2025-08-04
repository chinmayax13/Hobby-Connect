package backend.hobbiebackend.init;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

@SpringBootTest
public class LocationSeederTest{

    @Autowired
    private LocationSeeder locationSeeder;

    @Test
    public void setLocationEnums(){
        locationSeeder.seed();
    }
}
