let assertionResults = [];
let failureMessages = [];

describe("Transaction 33", () => {
  beforeEach(() => {
    // reset for each test case
    assertionResults = [];
    failureMessages = [];

    // Login with valid credentials
    cy.login("lstv", "lstventures");
  });

  it("1 Pax with Regular Transaction - Free Transaction" , () => {
    cy.get(':nth-child(3) > .sc-blHHSb').click().wait(1000);
    cy.get('.sc-dntaoT').click().wait(2000)
    cy.get('#postypcde').select("Dine-In").wait(1000)
    cy.get('#warcde').select("MILKTEA - INHOUSE").wait(1000)
    cy.get('#button-form-2').click().wait(1000)

     cy.contains("Tea").click();
     cy.contains("MILK TEA MED").click();
     cy.contains("Pearl GRN MT -Med").click();

     cy.fixture('ordering-scenarios.json').then((data) => {
    
      const ST = data[61].subtotal;
      const Discount = data[61].discount
      const Discount1 = Discount.toFixed(2)
      const LVA = data[61].lessVatAdj
      const LVA1 = LVA.toFixed(2)
      const T61_SCharge = data[61].serviceCharge
      const ServiceCharge1 = T61_SCharge.toFixed(2)
      const SCharge_dsc = data[61].serviceChargeDiscount
      const SCharge_dsc1 = SCharge_dsc.toFixed(2)
      const GT = data[61].total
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
 
     cy.contains("Payment").click().wait(2000);
     cy.get('.group.text-green-700').click()
 
     cy.get('#freeitem > .flex > .me-1').click()
     cy.get('#textreason').click().type("Birthdayyyy")
     cy.get('#button-form-2').click()
     cy.get('#button-form-2').click()
 })
 
 })