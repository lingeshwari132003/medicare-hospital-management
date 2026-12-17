
package com.hospital.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.hospital.management.entity.LaboratoryTest;

public interface LaboratoryTestRepository
        extends JpaRepository<LaboratoryTest, Long> {

}
