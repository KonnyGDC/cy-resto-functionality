let assertionResults = [];
let failureMessages = [];

describe("Transaction 15", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with 20% discount - to be VOID", () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(1000);
    cy.contains("Tea").click().wait(2000);
    cy.contains("MILK TEA MED").click().wait(2000);
    cy.contains("Matcha MT -Med").click().wait(2000);

    cy.contains("Add Discount").click().wait(2000);
    cy.get("#discde").select("20%").wait(2000);
    cy.get("#orderitmid0").click().wait(2000);
    cy.get("#button-form-2").click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10")
      .should("have.text", "Discount : 20%")
      .wait(2000);

    
      cy.fixture('ordering-scenarios.json').then((data) => {
    
        const ST = data[45].subtotal;
        const Discount = data[45].discount
        const Discount1 = Discount.toFixed(2)
        const LVA = data[45].lessVatAdj
        const LVA1 = LVA.toFixed(2)
        const T46_SCharge = data[45].serviceCharge
        const ServiceCharge1 = T46_SCharge.toFixed(2)
        const SCharge_dsc = data[45].serviceChargeDiscount
        const SCharge_dsc1 = SCharge_dsc.toFixed(2)
        const GT = data[45].total
        const total1 = GT.toFixed(2)
  
        cy.get(".bg-black > :nth-child(1) > :nth-child(2)").should(
          "have.text",
          ST +".00"
        );
        cy.get(".bg-black > :nth-child(2) > :nth-child(2)").should(
          "have.text",
          Discount1
        );
        cy.get(".bg-black > :nth-child(3) > :nth-child(2)").should(
          "have.text",
          LVA1
        );
  
         cy.get(':nth-child(5) > :nth-child(2)').should("have.text", ServiceCharge1);
        cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);
      
      })
    cy.contains("Payment").click();

   cy.contains("DEBIT CARD").click();
   cy.get("#cardclass").select("Master Card");
    cy.get("#banknamee").click().type("DC - BPI");
      cy.get("#cardno").click().type("1234569");
      cy.get("#cardholder").click().type("Kuneho");
      cy.get("#approvalcode").click().type("564685");
      cy.get("#button-form-2").click();

      cy.get("#customerName").click().type("Kuneho ngani");
      cy.get("#button-form-2").click();
      
    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700")
      .click()
      .wait(2000);
      /* cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages) */

    cy.get('.ant-modal-close').click()
    cy.wait(2000);
    


    cy.contains("Void Transaction").click();
    cy.get(".me-2").should("have.text", "Void Transaction");
    cy.contains("INV-0000000000000046").click().wait(1500);

    cy.contains("Set void reason").should("have.text", "Set void reason");
    cy.get("#voidreason").select("Food Quality Issue");
    cy.get("#button-form-2").click();
/* 
    cy.get(".Toastify__toast-body > :nth-child(2)").should(
      "have.text",
      "Transaction Void Successful" 
    );*/ 
  });

})