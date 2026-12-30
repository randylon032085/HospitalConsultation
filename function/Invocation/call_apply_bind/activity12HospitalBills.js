const patient1 = { name: "John", consultationFee: 500, insurance: true };
const patient2 = { name: "Maria", consultationFee: 800, insurance: false };
const patient3 = { name: "Peter", consultationFee: 1000, insurance: true };

function consultation(medicine, medicinePrice, labCost) {
  let consultationFee = this.consultationFee;

  let insurance = this.insurance === true ? consultationFee * 0.2 : 0;
  let insurancePercent = this.insurance === true ? 0.2 * 100 : 0;
  let finalConslutationFee = consultationFee - insurance;
  let medPrice = medicinePrice < 0 ? "Not Valid" : medicinePrice;
  let labcostDetails = labCost < 0 ? "Not Valid" : labCost;

  let totalCost = medicinePrice + labCost + finalConslutationFee;

  let totalCostMessage =
    labCost < 0 || medicinePrice < 0
      ? "Error please check the details"
      : totalCost;

  if (medicinePrice < 0 || labCost < 0) {
    const message = `\nPatient Name: ${this.name}
      Consultation fee: ${this.consultationFee}
      Discout: ${insurancePercent}%
      Total Discount: ${finalConslutationFee}

      Medicine: ${medicine}
      Medicine Price: ${medPrice}

      Laboratory: ${labcostDetails}
     --------------------------------------------
      Total Cost: ${totalCostMessage}
     --------------------------------------------`

      .trim()
      .replace(/^[ \t]+/gm, "");

    console.log(message);
    return;
  }
  const message = `\nPatient Name: ${this.name}
    Consultation fee: ${this.consultationFee}
    Discout: ${insurancePercent}%
    Total Discount: ${finalConslutationFee}

    Medicine: ${medicine}
    Medicine Price: ${medPrice}
    
    Laboratory: ${labcostDetails}
    
   ---------------------------------------------
    Total Cost: ${totalCostMessage} 
   ---------------------------------------------`
    .trim()
    .replace(/^[ \t]+/gm, "");

  console.log(message);
}

consultation.call(patient1, "Penicilin", 20, 300);
consultation.apply(patient2, ["Amoxicilin", 85, -10]);
const patientConsultation = consultation.bind(patient3);
patientConsultation("Viagra", 60, 1000);
patientConsultation("Malathion", -20, 500);
