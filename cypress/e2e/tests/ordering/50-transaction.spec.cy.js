let assertionResults = [];
let failureMessages = [];

describe("Transaction 17", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with PWD Discount - to be VOID", () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(1000);
    cy.contains("Tea").click().wait(2000);
    cy.contains("MILK TEA MED").click().wait(2000);
    cy.contains("Golden Dragon MT -Med").click().wait(2000);

    cy.contains("Add Discount").click().wait(2000);
    cy.get("#discde").select("PWD").wait(2000);
    cy.get("#orderitmid0").click().wait(2000);
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("ehhh").wait(2000);
    cy.get("#cardno").click().type("12342345235").wait(2000);
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10")
      .should("have.text", "Discount : PWD")
      .wait(2000);

   
      cy.fixture('ordering-scenarios.json').then((data) => {
    
        const ST = data[47].subtotal;
        const Discount = data[47].discount
        const Discount1 = Discount.toFixed(2)
        const LVA = data[47].lessVatAdj
        const LVA1 = LVA.toFixed(2)
        const T48_SCharge = data[47].serviceCharge
        const ServiceCharge1 = T48_SCharge.toFixed(2)
        const SCharge_dsc = data[47].serviceChargeDiscount
        const SCharge_dsc1 = SCharge_dsc.toFixed(2)
        const GT = data[47].total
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
          cy.get(':nth-child(6) > :nth-child(2)').should("have.text", SCharge_dsc1);
        cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);
      
      })
    cy.contains("Payment").click().wait(2000);
    cy.get(":nth-child(4) > :nth-child(1) > #cn-btn").click();
    cy.get(":nth-child(1) > :nth-child(1) > #cn-btn").click();
    cy.get(":nth-child(4) > :nth-child(2) > #cn-btn").click();
    cy.get(":nth-child(4) > :nth-child(2) > #cn-btn").click();

    cy.contains("GC").click().wait(2000);

    cy.contains("Gift Card").click().wait(2000);
    cy.get("#approvalcode").click().type("564685");

    cy.get("#customerName").click().type("Gegege").wait(2000);
    cy.get("#button-form-2").click().wait(2000);

    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
    cy.wait(2000);
    cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)

    cy.get('.ant-modal-close').click()

    cy.contains("Void Transaction").click().wait(2000);
    cy.get(".me-2").should("have.text", "Void Transaction").wait(2000);
    cy.contains("INV-0000000000000048").click().wait(1500);

    cy.contains("Set void reason").should("have.text", "Set void reason");
    cy.get("#voidreason").select("Order Duplication");
    cy.get("#button-form-2").click().wait(2000);

    cy.get(".Toastify__toast-body > :nth-child(2)").should(
      "have.text",
      "Transaction Void Successful"
    );

  });

})