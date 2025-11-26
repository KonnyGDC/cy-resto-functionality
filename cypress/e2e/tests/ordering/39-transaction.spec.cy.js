let assertionResults = [];
let failureMessages = [];

describe("Transaction 4", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];


    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });
  // Milktea Scenario 4
  it("Dine-in Transaction with Senior Discount and Service Charge - Check", () => {
    cy.wait(2000);
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(2000);
    cy.contains("Tea").click().wait(1000);
    cy.contains("MILK TEA MED").click().wait(1000);
    cy.contains("Strawberry Bliss MT -Med").click().wait(1000);
    cy.contains("Dragon MT -Med").click().wait(1000);
    
    cy.get(":nth-child(5) > .bg-green-100").click();
    cy.get(".px-8").should("have.text", "Add discount");
    cy.get("#discde").select("Senior");
    cy.get("#orderitmid").click();
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("Bebangg");
    cy.get("#cardno").click().type("523634");
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Senior"
    );
    cy.get(":nth-child(4) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Senior"
    );

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[36].subtotal;
      const Discount = data[36].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[36].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T37_SCharge = data[36].serviceCharge
      const ServiceCharge1 = T37_SCharge.toFixed(2)
      const SCharge_dsc = data[36].serviceChargeDiscount
      const SCharge_dsc1 = SCharge_dsc.toFixed(2)
      const GT = data[36].total
      const total1 = GT.toFixed(2)

             cy.get('.p-2 > :nth-child(2) > :nth-child(2)').should("have.text", ST + ".00");
      cy.get(".bg-black > :nth-child(2) > :nth-child(2)").should(
        "have.text",
        Discount1
      );
      cy.get(".bg-black > :nth-child(3) > :nth-child(2)").should(
        "have.text",
        LVA1
      );
       cy.get(':nth-child(5) > :nth-child(2)').should("have.text", ServiceCharge1);
        cy.get(':nth-child(6) > :nth-child(2)').should("have.text", SCharge_dsc1);
      cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);
  
      cy.contains("Payment").click();
      cy.get(".ml-5 > :nth-child(2) > :nth-child(1) > :nth-child(2)").should(
        "have.text",
        "145.37"
      );
      cy.get(".ml-5 > :nth-child(2) > :nth-child(2) > :nth-child(2)").should(
        "have.text",
        "-" + Discount1
      );
      cy.get(".ml-5 > :nth-child(2) > :nth-child(3) > :nth-child(2)").should(
        "have.text",
        "-" + LVA1
      );
      cy.get(".ml-5 > :nth-child(2) > :nth-child(4)").should(
        "have.text",
        "Service Charge " + ServiceCharge1
      );
      cy.get(".ml-5 > :nth-child(2) > :nth-child(5)").should(
        "have.text",
        "SCharge Discount -" + SCharge_dsc1
      );
      cy.get(".text-red > :nth-child(2)").should("have.text", "₱" + total1);
  
      cy.get(':nth-child(13) > #ob-div').click();
      cy.get(".px-8").should("have.text", "Payment");
      cy.get(".overflow-hidden > span").should("have.text", "₱149.37");
      cy.contains("CHECK").click();
      cy.get("#chkbnks").click().type("SM CHEQUE");;
      cy.get("#chknum").click().type("654654646546");
      cy.get("#input-date-v2-date-picker").click().select("2025-09-26");
      cy.get("#button-form-2").click();


      cy.get("#customerName").click().type("Kuneho nganiiiii");
      cy.get("#button-form-2").click();


      cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
      /* cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages) */
      cy.get('.ant-modal-close').click()
      cy.wait(5000)
    });
  

})
    
})