
package com.hospital.management.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.hospital.management.entity.Billing;
import com.hospital.management.service.BillingService;

@RestController
@RequestMapping("/api/billings")
@CrossOrigin(origins = "http://localhost:4200")
public class BillingController {

    private final BillingService billingService;

    public BillingController(BillingService billingService) {
        this.billingService = billingService;
    }

    @PostMapping
    public Billing addBilling(@RequestBody Billing billing) {
        return billingService.saveBilling(billing);
    }

    @GetMapping
    public List<Billing> getAllBillings() {
        return billingService.getAllBillings();
    }

    @GetMapping("/{id}")
    public Billing getBillingById(@PathVariable Long id) {
        return billingService.getBillingById(id);
    }

    @PutMapping("/{id}")
    public Billing updateBilling(
            @PathVariable Long id,
            @RequestBody Billing billing) {

        Billing existingBilling = billingService.getBillingById(id);

        existingBilling.setPatient(billing.getPatient());
        existingBilling.setBillingDate(billing.getBillingDate());
        existingBilling.setConsultationFee(billing.getConsultationFee());
        existingBilling.setMedicineCharges(billing.getMedicineCharges());
        existingBilling.setLaboratoryCharges(billing.getLaboratoryCharges());
        existingBilling.setTotalAmount(billing.getTotalAmount());
        existingBilling.setPaymentStatus(billing.getPaymentStatus());

        return billingService.saveBilling(existingBilling);
    }

    @DeleteMapping("/{id}")
    public String deleteBilling(@PathVariable Long id) {
        billingService.deleteBilling(id);
        return "Billing deleted successfully!";
    }
}
