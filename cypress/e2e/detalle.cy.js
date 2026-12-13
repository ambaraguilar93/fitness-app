describe("Detalle de entrenamiento (GraphQL)", () => {
    it("debería abrir el detalle desde el listado con ejercicios, repeticiones y calorías", () => {
        cy.visit("/entrenamientos");

        cy.get('[data-testid="ver-detalle-3"]').click();

        cy.location("pathname").should("eq", "/entrenamientos/3");
        cy.get('[data-testid="detalle-titulo"]').should("contain.text", "Piernas y glúteos");
        cy.get('[data-testid="detalle-calorias"]').should("contain.text", "410 kcal");
        cy.get('[data-testid="ejercicio"]').should("have.length", 4);
        cy.get('[data-testid="lista-ejercicios"]').should("contain.text", "Hip thrust").and("contain.text", "12 por pierna");
    });
});