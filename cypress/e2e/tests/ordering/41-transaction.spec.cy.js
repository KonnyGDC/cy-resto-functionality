let assertionResults = [];
let failureMessages = [];

describe("Transaction 6", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });
  // Milktea Scenario 6
  it("Dine-in Transaction with Athlete Discount and Service Charge - E-wallet", () => {
    cy.wait(2000);
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(2000);
    cy.contains("Tea").click().wait(1000);
    cy.contains("MILK TEA MED").click().wait(1000);
    cy.contains("Peach Lychee MT -Med").click().wait(1000);
 
    cy.contains("Add Discount").click();
    cy.get("#discde").select("Athlete");
    cy.get("#orderitmid").click();
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("Geraldine");
    cy.get("#cardno").click().type("997675564654");
    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();

    cy.get(":nth-child(2) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Athlete"
    );
    cy.get(":nth-child(4) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Athlete"
    );

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[38].subtotal;
      const Discount = data[38].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[38].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T39_SCharge = data[38].serviceCharge
      const ServiceCharge1 = T39_SCharge.toFixed(2)
      const SCharge_dsc = data[38].serviceChargeDiscount
      const GT = data[38].total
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
             cy.get('.p-2 > :nth-child(2) > :nth-child(2)').should("have.text", ST + ".00");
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

    })
    
    cy.contains("OTHER PAYMENT").click();
    cy.get("custom-modal-div-3").click("E-Wallet");
    cy.get("#approvalcode").click().type("555555");;
    cy.get("#button-form-2").click();

    cy.get("#button-form-2").click();

    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
    cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)
    cy.get('.ant-modal-close').click()
    cy.wait(5000)
  });


})