let assertionResults = [];
let failureMessages = [];

describe("Transaction 20", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with Diplomat Discount - to be VOID", () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(1000);
    cy.contains("Tea").click().wait(2000);
    cy.contains("MILK TEA MED").click().wait(2000);
    cy.contains("Vanilla MT -Med").click().wait(2000);

    cy.contains("Add Discount").click().wait(2000);
    cy.get("#discde").select("Diplomat").wait(2000);
    cy.get("#orderitmid0").click().wait(2000);
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("Diploooo");
    cy.get('#address').click().type ("Philippines")
    cy.get("#cardno").click().type("345345");
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Diplomat"
    ).wait(2000);

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[50].subtotal;
      const Discount = data[50].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[50].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T51_SCharge = data[50].serviceCharge
      const ServiceCharge1 = T51_SCharge.toFixed(2)
      const SCharge_dsc = data[50].serviceChargeDiscount
      const SCharge_dsc1 = SCharge_dsc.toFixed(2)
      const GT = data[50].total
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
      cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);
    
    })

    cy.contains("Payment").click();
    cy.get(":nth-child(4) > :nth-child(1) > #cn-btn").click();
    cy.get(":nth-child(1) > :nth-child(1) > #cn-btn").click();
    cy.get(":nth-child(4) > :nth-child(2) > #cn-btn").click();
    cy.get(":nth-child(4) > :nth-child(2) > #cn-btn").click();


    cy.contains("CASH").click();
    cy.get("#customerName").click().type("gegegege");
    cy.get("#button-form-2").click();

    cy.contains("CASH").click();
    cy.get("#customerName").click().type("Gegegegi");
    cy.get("#button-form-2").click();
   
    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click().wait(2000);
    cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)

    cy.wait(2000);
    cy.get('.ant-modal-close').click()

    cy.contains("Void Transaction").click();
    cy.get(".me-2").should("have.text", "Void Transaction");
    cy.contains("INV-0000000000000051").click().wait(1500);

    cy.contains("Set void reason").should("have.text", "Set void reason");
    cy.get("#voidreason").select("Customer Cancelled Order");
    cy.get("#button-form-2").click();

  });
})