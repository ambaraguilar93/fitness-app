describe("Navegación principal", () => {
    it("debería ir desde Inicio al listado de entrenamientos obtenido por REST", () => {
        cy.visit("/");

        cy.get("h1").should("contain.text", "Sigue tus entrenamientos");
        cy.get('[data-testid="cta-entrenamientos"]').click();

        cy.location("pathname").should("eq", "/entrenamientos");
        cy.get('[data-testid="estado-cargando"]').should("not.exist");
        cy.get('[data-testid="tarjeta-entrenamiento"]').should("have.length", 6);
        cy.get('[data-testid="nav-entrenamientos"]').should("have.attr", "aria-current", "page");
    });
});