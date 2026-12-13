describe("Listado de entrenamientos", () => {
    beforeEach(() => {
        cy.visit("/entrenamientos");
        cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);
    });

    it("debería filtrar por categoría y volver a mostrar todas", () => {
        cy.get('[data-testid="filtro-Fuerza"]').click();

        cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 2);
        cy.get('[data-testid="resumen-filtro"]').should("contain.text", "Mostrando 2 de 6");
        cy.location("search").should("eq", "?categoria=Fuerza");

        cy.get('[data-testid="filtro-todas"]').click();
        cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);
    });

    it("debería mostrar un error del servidor y recuperar el listado al reintentar", () => {
        cy.get('[data-testid="simular-500"]').click();

        cy.get('[data-testid="estado-error"]')
            .should("be.visible")
            .and("contain.text", "El servidor tuvo un problema. Intenta nuevamente.");

        cy.get('[data-testid="boton-reintentar"]').click();

        cy.get('[data-testid="estado-error"]').should("not.exist");
        cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);
    });
});