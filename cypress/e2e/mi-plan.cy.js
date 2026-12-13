describe("Mi plan", () => {
    it("debería agregar un entrenamiento, completarlo y conservarlo al recargar", () => {
        cy.visit("/entrenamientos/1");

        cy.get('[data-testid="detalle-titulo"]').should("contain.text", "Cardio quema grasa");
        cy.get('[data-testid="boton-agregar-plan"]').click();

        cy.get('[data-testid="en-plan"]').should("be.visible");
        cy.get('[data-testid="contador-plan"]').should("contain.text", "(1)");

        cy.get('[data-testid="nav-mi-plan"]').click();
        cy.location("pathname").should("eq", "/mi-plan");
        cy.get('[data-testid="item-plan"]').should("have.length", 1).and("contain.text", "Cardio quema grasa");

        cy.get('[data-testid="alternar-completado-1"]').check();
        cy.get('[data-testid="progreso-plan"]').should("contain.text", "100%");

        cy.reload();
        cy.get('[data-testid="alternar-completado-1"]').should("be.checked");
        cy.get('[data-testid="progreso-plan"]').should("contain.text", "1 de 1 completados");
    });
});