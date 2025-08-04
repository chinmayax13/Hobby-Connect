package backend.hobbiebackend.init;

import backend.hobbiebackend.model.entities.Location;
import backend.hobbiebackend.model.entities.enums.LocationEnum;
import backend.hobbiebackend.model.repository.LocationRepository;
import org.springframework.stereotype.Component;

import javax.annotation.PostConstruct;

@Component
public class LocationSeeder {

    private final LocationRepository locationRepository;

    public LocationSeeder(LocationRepository locationRepository) {
        this.locationRepository = locationRepository;
    }

    @PostConstruct
    public void seed() {
        for (LocationEnum locationEnum : LocationEnum.values()) {
            boolean exists = locationRepository.existsByName(locationEnum);
            if (!exists) {
                locationRepository.save(new Location(locationEnum));
            }
        }
    }
}
