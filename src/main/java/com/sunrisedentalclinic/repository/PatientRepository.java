package com.sunrisedentalclinic.repository;

import com.sunrisedentalclinic.sunrise_dental_clinic.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
}