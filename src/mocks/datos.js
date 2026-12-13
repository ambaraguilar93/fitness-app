// Datos simulados del backend. 
// El listado (REST) entrega el resumen y el detalle (GraphQL) agrega ejercicios y calorías.
export const entrenamientos = [
    { id: 1, titulo: "Cardio quema grasa", duracion: 30, categoria: "Cardio", nivel: "Principiante" },
    { id: 2, titulo: "Fuerza tren superior", duracion: 45, categoria: "Fuerza", nivel: "Intermedio" },
    { id: 3, titulo: "Piernas y glúteos", duracion: 50, categoria: "Fuerza", nivel: "Avanzado" },
    { id: 4, titulo: "HIIT express", duracion: 20, categoria: "HIIT", nivel: "Intermedio" },
    { id: 5, titulo: "Yoga y movilidad", duracion: 35, categoria: "Flexibilidad", nivel: "Principiante" },
    { id: 6, titulo: "Running intervalado", duracion: 40, categoria: "Cardio", nivel: "Avanzado" },
];

export const detalles = {
    1: {
        caloriasQuemadas: 280,
        ejercicios: [
            { nombre: "Trote suave", series: 1, repeticiones: "10 min" },
            { nombre: "Jumping jacks", series: 3, repeticiones: "40" },
            { nombre: "Escaladores", series: 3, repeticiones: "30" },
        ],
    },
    2: {
        caloriasQuemadas: 320,
        ejercicios: [
            { nombre: "Press banca", series: 4, repeticiones: "10" },
            { nombre: "Remo con barra", series: 4, repeticiones: "10" },
            { nombre: "Press militar", series: 3, repeticiones: "12" },
            { nombre: "Curl de bíceps", series: 3, repeticiones: "12" },
        ],
    },
    3: {
        caloriasQuemadas: 410,
        ejercicios: [
            { nombre: "Sentadilla con barra", series: 4, repeticiones: "8" },
            { nombre: "Peso muerto rumano", series: 4, repeticiones: "10" },
            { nombre: "Hip thrust", series: 4, repeticiones: "12" },
            { nombre: "Zancadas", series: 3, repeticiones: "12 por pierna" },
        ],
    },
    4: {
        caloriasQuemadas: 300,
        ejercicios: [
            { nombre: "Burpees", series: 4, repeticiones: "15" },
            { nombre: "Sentadilla con salto", series: 4, repeticiones: "20" },
            { nombre: "Plancha", series: 4, repeticiones: "40 s" },
        ],
    },
    5: {
        caloriasQuemadas: 150,
        ejercicios: [
            { nombre: "Saludo al sol", series: 3, repeticiones: "5" },
            { nombre: "Postura del guerrero", series: 2, repeticiones: "30 s por lado" },
            { nombre: "Estiramiento de isquiotibiales", series: 2, repeticiones: "45 s" },
        ],
    },
    6: {
        caloriasQuemadas: 450,
        ejercicios: [
            { nombre: "Calentamiento", series: 1, repeticiones: "8 min" },
            { nombre: "Sprint", series: 8, repeticiones: "1 min" },
            { nombre: "Trote de recuperación", series: 8, repeticiones: "2 min" },
        ],
    },
};