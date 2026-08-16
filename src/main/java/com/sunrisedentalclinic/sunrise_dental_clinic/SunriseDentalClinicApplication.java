package com.sunrisedentalclinic.sunrise_dental_clinic;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@ComponentScan("com.sunrisedentalclinic")
@EnableJpaRepositories("com.sunrisedentalclinic.repository")
public class SunriseDentalClinicApplication {

    public static void main(String[] args) {
        SpringApplication.run(SunriseDentalClinicApplication.class, args);
    }
}
