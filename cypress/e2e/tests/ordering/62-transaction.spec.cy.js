let assertionResults = [];
let failureMessages = [];

describe("Transaction 30", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with Diplomat Discount - to be REFUND", () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(1000);
    cy.contains("Tea").click();
    cy.contains("MILK TEA MEDl").click();
    cy.contains("Orig MT Nai cha (N P) -Med").click();

    cy.contains("Add Discount").click().wait(2000);

    cy.get("#discde").select("Diplomat").wait(2000);
    cy.get("#orderitmid0").click().wait(2000);
    cy.get("#button-form-2").click().wait(2000);

    cy.get("#cardholder").click().type("Devil Jin").wait(2000);
    cy.get('#address').click().type ("Philippines")
    cy.get("#cardno").click().type("23423425").wait(2000);
  
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10")
      .should("have.text", "Discount : Diplomat")
      .wait(2000);

      cy.fixture('ordering-scenarios.json').then((data) => {
    
        const ST = data[59].subtotal;
        const Discount = data[59].discount
        const Discount1 = Discount.toFixed(2)
        const LVA = data[59].lessVatAdj
        const LVA1 = LVA.toFixed(2)
        const T60_SCharge = data[59].serviceCharge
        const ServiceCharge1 = T60_SCharge.toFixed(2)
        const SCharge_dsc = data[29].serviceChargeDiscount
        const SCharge_dsc1 = SCharge_dsc.toFixed(2)
        const GT = data[59].total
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
      cy.get("#cardclass").select("Visa");
      cy.get("#banknamee").click().type("DC - BDO");
      cy.get("#cardno").click().type("123456");
      cy.get("#cardholder").click().type("Kazama");
      cy.get("#approvalcode").click().type("56465");
      cy.get("#button-form-2").click();

      cy.get("#customerName").click().type("Renz ngani");
      cy.get("#button-form-2").click();
  
    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700")
      .click()
      .wait(2000);
      /* cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages) */


    cy.get('.ant-modal-close').click()
    cy.wait(3000);

    cy.contains("Refund Transaction").click().wait(2000);
    cy.get('#usrcde').click().type("lstv")
    cy.get('#usrpwd').click().type("lstventures")
    cy.get('.mt-8 > .sc-gtLWhw').click()
    
    cy.get(".px-8").should("have.text", "Refund Transaction").wait(1500);
    cy.get("#refundreason").select("Food Quality Issue").wait(2000);
    cy.get("#button-form-2").click().wait(2000);

    cy.get(".me-2").should("have.text", "REF-0000000000000018");
    cy.get(".justify-between > .group").click().wait(1500);
    cy.contains("INV-0000000000000058").click().wait(1500);

/*     cy.get(".css-1ex1afd-MuiTableCell-root")
      .should("have.text", "KM Burger Steak")
      .wait(2000); */
    cy.get("#refundqty").clear().type("1").wait(2000);
    cy.get(".MuiTableBody-root > .MuiTableRow-root > :nth-child(4)")
      .should("have.text", "78.57")
      .wait(2000);
    cy.contains("Next").click();

    cy.get('#rt-h1').should(
      "have.text",
      "TOTAL : 78.57"
    );
    cy.get(":nth-child(3) > .group").click();
    cy.contains("Proceed").click();
    cy.contains("Transaction Refunded.").should(
      "have.text",
      "Transaction Refunded."
    );
    cy.wait(5000)
  });

})