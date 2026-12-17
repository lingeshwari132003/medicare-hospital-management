
package com.hospital.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hospital.management.entity.Medicine;

public interface MedicineRepository extends JpaRepository<Medicine, Long> {

}
