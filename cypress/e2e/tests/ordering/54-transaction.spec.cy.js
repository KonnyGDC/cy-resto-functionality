let assertionResults = [];
let failureMessages = [];

describe("Transaction 21", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with MEMC Senior Discount - to be VOID", () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(2000).wait(2000);
    cy.get(".px-8").should("have.text", "Add new transaction").wait(2000);
    cy.get('#postypcde').select("Takeout")
    cy.get('#warcde').select("MILKTEA - INHOUSE")
    cy.get('#button-form-2').click().wait(1000);

    cy.contains(/^Tea$/).click().wait(1000);;
    cy.contains(/^MILK TEA MED$/).click();
    cy.contains(
      "Caramel MT -Med"
    ).click();

    cy.contains("Add Discount").click().wait(2000);
    cy.get("#discde").select("Senior");
    cy.get("#orderitmid0").click();
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("Debonggg");
    cy.get("#cardno").click().type("234");
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Senior"
    );

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[51].subtotal;
      const Discount = data[51].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[51].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T52_SCharge = data[51].serviceCharge
      const ServiceCharge1 = T52_SCharge.toFixed(2)
      const SCharge_dsc = data[51].serviceChargeDiscount
      const SCharge_dsc1 = SCharge_dsc.toFixed(2)
      const GT = data[51].total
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
    
    })

    cy.contains("Payment").click();

     cy.contains("OTHER PAYMENT").click();
    cy.get("custom-modal-div-3").click("E-Wallet");
    cy.get("#approvalcode").click().type("555555");;
    cy.get("#button-form-2").click();

    cy.get("#customerName").click().type("MEMSIIII");
    cy.get("#button-form-2").click();

    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
    cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)
    cy.get('.ant-modal-close').click()
    cy.wait(2000);


    cy.contains("Void Transaction").click();
    cy.get(".me-2").should("have.text", "Void Transaction");
    cy.contains("INV-0000000000000052").click().wait(1500);

    cy.contains("Set void reason").should("have.text", "Set void reason");
    cy.get("#voidreason").select("Customer Cancelled Order");
    cy.get("#button-form-2").click();

  });

})