let assertionResults = [];
let failureMessages = []; // Milktea Scenario 2

describe("Transaction 1", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  // Milktea Scenario 2
    it("Dine-in Regular Transaction and Service Charge - Credit Card", () => {
      cy.get(':nth-child(3) > .sc-blHHSb').click().wait(2000).wait(2000);
      cy.get(".px-8").should("have.text", "Add new transaction").wait(2000);
      cy.get("#postypcde").select("Dine-In").wait(2000);
      cy.get("#warcde").select("MILKTEA - INHOUSE").wait(2000);
      cy.contains("Proceed").click();
      cy.url({ timeout: 10000 }).should("contain", "/pages/ordering").wait(2000);
      cy.contains("Tea").click().wait(2000);
      cy.contains(/^MILK TEA LRG$/).click().wait(2000)
      cy.contains(/^Strawberry Bliss MT -Lrg$/).click().wait(2000);
      cy.contains(/^MILK TEA MED$/).click().wait(2000)
      cy.contains(/^Strawberry MT -Med$/).click().wait(2000);

      cy.fixture('ordering-scenarios.json').then((data) => {
    
            const ST = data[34].subtotal 
            const T35_Scharge = data[34].serviceCharge
            const ServiceCharge1 = Number(T35_Scharge.toFixed(2))
            const total = data[34].total
            const total1 = total.toFixed(2)

         cy.get('.p-2 > :nth-child(2) > :nth-child(2)').should("have.text", ST + ".00");
         cy.get(':nth-child(5) > :nth-child(2)').should("have.text", ServiceCharge1);
        cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);

      })
  
      cy.get(":nth-child(12) > .bg-green-100").click();
      cy.get(".px-8").should("have.text", "Payment");
      cy.get(".overflow-hidden > span").should("have.text", "₱217.86");
      cy.contains("CREDIT CARD").click();
      cy.get("#cardclass").select("Master Card");
      cy.get("#banknamee").click().type("CC - BDO");
      cy.get("#cardno").click().type("123456");
      cy.get("#cardholder").click().type("Renzz Pogitsuu");
      cy.get("#approvalcode").click().type("56465");
      cy.get("#button-form-2").click();

      cy.get("#customerName").click().type("Renz ngani");
      cy.get("#button-form-2").click();
  
      cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
      /* cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages) */
      cy.get('.ant-modal-close').click()

      cy.wait(5000)
    });

})