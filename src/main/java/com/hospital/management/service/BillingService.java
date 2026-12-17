
package com.hospital.management.service;

import org.springframework.stereotype.Service;
import java.util.List;

import com.hospital.management.entity.Billing;
import com.hospital.management.repository.BillingRepository;

@Service
public class BillingService {

    private final BillingRepository billingRepository;

    public BillingService(BillingRepository billingRepository) {
        this.billingRepository = billingRepository;
    }

    public Billing saveBilling(Billing billing) {
        return billingRepository.save(billing);
    }

    public List<Billing> getAllBillings() {
        return billingRepository.findAll();
    }

    public Billing getBillingById(Long id) {
        return billingRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Billing not found"));
    }

    public void deleteBilling(Long id) {
        billingRepository.deleteById(id);
    }
}
