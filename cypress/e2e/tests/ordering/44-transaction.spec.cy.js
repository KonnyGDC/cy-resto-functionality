let assertionResults = [];
let failureMessages = [];

describe("Transaction 9", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("Take-out Transaction with Senior Citizen and Service Charge and MEMC 100", () => {
    cy.wait(2000);
    cy.get(':nth-child(3) > .sc-blHHSb').click()
    cy.get('.sc-dntaoT').click().wait(2000)
    cy.get('#postypcde').select("Takeout")
    cy.get('#warcde').select("MILKTEA - INHOUSE")
    cy.get('#button-form-2').click()
    cy.wait(3000)

    cy.contains(/^Tea$/).click().wait(2000);
    cy.contains(/^MILK TEA MED$/).click().wait(1000);
    cy.contains(
      "Caramel MT -Med"
    )
      .click()
      .wait(1000);
    
/*    cy.get('.bg-green-500').click() */

    cy.contains("Add Discount").click();
    cy.get("#discde").select("Senior");
    cy.get("#orderitmid0").click();
    cy.get("#button-form-2").click();

    cy.get("#cardholder").click().type("Giselle");
    cy.get("#cardno").click().type("3423456");

    cy.get('#discountUser > #button-form-div-1 > #button-form-div-2 > #button-form-2').click();
/*     cy.get(":nth-child(3) > .MuiTableCell-root > .flex > .ml-10").should(
      "have.text",
      "Discount : Senior"
    ); */
    cy.get('.MuiTableCell-root > .flex').should(
      "have.text",
      "Discount : Senior"
    );

    cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[41].subtotal;
      const Discount = data[41].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[41].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T42_SCharge = data[41].serviceCharge
      const ServiceCharge1 = T42_SCharge.toFixed(2)
      const SCharge_dsc = data[41].serviceChargeDiscount
      const SCharge_dsc1 = SCharge_dsc.toFixed(2)
      const GT = data[41].total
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

      cy.get(":nth-child(12) > .bg-green-100").click();
      cy.get(":nth-child(4) > :nth-child(1) > #cn-btn").click();
      cy.get(":nth-child(2) > :nth-child(2) > #cn-btn").click();
      cy.get(":nth-child(4) > :nth-child(2) > #cn-btn").click();

      cy.contains("CREDIT CARD").click();
      cy.get("#cardclass").select("Master Card");
      cy.get("#banknamee").click().type("CC - BDO");
      cy.get("#cardno").click().type("123456");
      cy.get("#cardholder").click().type("Renzz Pogitsuu");
      cy.get("#approvalcode").click().type("56465");
      cy.get("#button-form-2").click();

      cy.get("#customerName").click().type("Renz ngani");
      cy.get("#button-form-2").click();

      cy.contains("OTHER PAYMENT").click();
      cy.get("custom-modal-div-3").click("E-Wallet");
      cy.get("#approvalcode").click().type("5555556");;
      cy.get("#button-form-2").click();

     cy.get("#button-form-2").click();
   
    cy.get(".my-5 > .grid > :nth-child(1) > .text-green-700").click();
    cy.checkToastifyVisibility('#postTransactionV2', '1000', 'Check if the toast will appear', 'Transaction Complete', assertionResults, failureMessages)
    cy.get('.ant-modal-close').click()
    cy.wait(5000)
  });

})