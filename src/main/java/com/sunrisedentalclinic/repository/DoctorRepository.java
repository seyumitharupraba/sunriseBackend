package com.sunrisedentalclinic.repository;

import com.sunrisedentalclinic.sunrise_dental_clinic.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
}