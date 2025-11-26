let assertionResults = [];
let failureMessages = [];

describe("Transaction 2", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];


    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });
// Milktea Scenario 3
  it("Dine-in Regular Transaction with 20% Discount and Service Charge - Debit Card", () => {
    cy.wait(2000);
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(2000);
    cy.url({ timeout: 10000 }).should("contain", "/pages/ordering").wait(2000);
    cy.contains("Tea").click().wait(2000);
    cy.contains(/^MILK TEA MED$/).click().wait(2000)
    cy.contains("Orig MT Nai cha (N P) -Med").click().wait(2000);
    cy.contains("Almond MT -Med").click().wait(2000);
    cy.contains("Pearl BLK MT -Med").click().wait(2000);

    cy.contains("Add Discount").click();
    cy.get(".px-8").should("have.text", "Add discount");
    cy.get("#discde").select("20%");
    cy.get("#orderitmid").click();
    cy.get("#button-form-2").click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex").should(
      "have.text",
      "Discount : 10%"
    );
    cy.get(":nth-child(4) > .MuiTableCell-root > .flex").should(
      "have.text",
      "Discount : 10%"
    );

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[35].subtotal;
      const T36_SCharge = data[35].serviceCharge
      const ServiceCharge1 = T36_SCharge.toFixed(2)
      const Discount = data[35].discount
      const Discount1 = Discount.toFixed(2)
      const GT = data[35].total
      const total1 = GT.toFixed(2)

       cy.get('.p-2 > :nth-child(2) > :nth-child(2)').should("have.text", ST + ".00");
       cy.get(':nth-child(5) > :nth-child(2)').should("have.text", ServiceCharge1);
      cy.get(".bg-black > :nth-child(2) > :nth-child(2)").should(
        "have.text",
        Discount1
      );
      cy.get(".font-extrabold > :nth-child(2)").should("have.text", total1);

})

    cy.get(':nth-child(13) > #ob-div').click();
    cy.contains("DEBIT CARD").click();
    cy.get("#cardclass").select("Visa");
    cy.get("#banknamee").click().type("DC - BPI");
      cy.get("#cardno").click().type("1234569");
      cy.get("#cardholder").click().type("Kuneho");
      cy.get("#approvalcode").click().type("564685");
      cy.get("#button-form-2").click();

      cy.get("#customerName").click().type("Kuneho ngani");
      cy.get("#button-form-2").click();
    
    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
/*     cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)
 */    cy.get('.ant-modal-close').click()

    cy.wait(5000)
  });


})