
//Configuración de Babel exclusiva para Jest.

function reemplazarImportMeta({ types: t }) {
    return {
        name: "reemplazar-import-meta-para-jest",
        visitor: {
            MetaProperty(ruta) {
                if (
                    t.isIdentifier(ruta.node.meta, { name: "import" }) &&
                    t.isIdentifier(ruta.node.property, { name: "meta" })
                ) {
                    ruta.replaceWith(
                        t.objectExpression([
                            t.objectProperty(
                                t.identifier("env"),
                                t.memberExpression(t.identifier("process"), t.identifier("env"))
                            ),
                            t.objectProperty(t.identifier("hot"), t.identifier("undefined")),
                        ])
                    );
                }
            },
        },
    };
}

module.exports = {
    presets: [
        ["@babel/preset-env", { targets: { node: "current" } }],
        ["@babel/preset-react", { runtime: "automatic" }],
    ],
    plugins: [reemplazarImportMeta],
};