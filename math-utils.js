// Utilidades matemáticas para resolver sistemas de ecuaciones

class EquationSystem {
    constructor(size) {
        this.size = size; // 2 o 3
    }

    // Método de Eliminación de Gauss
    gauss(matrix, constants) {
        const n = this.size;
        // Crear copias para no modificar los originales
        const A = matrix.map(row => [...row]);
        const b = [...constants];
        const steps = [];

        // Eliminación hacia adelante
        for (let i = 0; i < n; i++) {
            // Encontrar pivote
            let maxRow = i;
            for (let k = i + 1; k < n; k++) {
                if (Math.abs(A[k][i]) > Math.abs(A[maxRow][i])) {
                    maxRow = k;
                }
            }

            // Intercambiar filas si es necesario
            if (maxRow !== i) {
                [A[i], A[maxRow]] = [A[maxRow], A[i]];
                [b[i], b[maxRow]] = [b[maxRow], b[i]];
                steps.push({
                    description: `Intercambiar fila ${i + 1} con fila ${maxRow + 1}`,
                    matrix: A.map(r => [...r]),
                    constants: [...b]
                });
            }

            if (Math.abs(A[i][i]) < 1e-10) {
                return { error: "Sistema no tiene solución única (matriz singular)" };
            }

            // Eliminar debajo del pivote
            for (let k = i + 1; k < n; k++) {
                const factor = A[k][i] / A[i][i];
                steps.push({
                    description: `Fila ${k + 1} = Fila ${k + 1} - (${factor.toFixed(4)}) × Fila ${i + 1}`,
                    matrix: A.map(r => [...r]),
                    constants: [...b]
                });

                for (let j = i; j < n; j++) {
                    A[k][j] -= factor * A[i][j];
                }
                b[k] -= factor * b[i];
            }
        }

        // Sustitución hacia atrás
        const solution = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            solution[i] = b[i];
            for (let j = i + 1; j < n; j++) {
                solution[i] -= A[i][j] * solution[j];
            }
            if (Math.abs(A[i][i]) < 1e-10) {
                return { error: "Sistema no tiene solución única" };
            }
            solution[i] /= A[i][i];
        }

        return { solution, steps };
    }

    // Regla de Cramer
    cramer(matrix, constants) {
        const n = this.size;
        const steps = [];

        // Calcular determinante principal
        const detA = this.determinant(matrix);
        steps.push({
            description: `Determinante de la matriz principal: ${detA.toFixed(6)}`
        });

        if (Math.abs(detA) < 1e-10) {
            return { error: "Sistema no tiene solución única (determinante = 0)" };
        }

        const solution = [];

        // Para cada variable, calcular su determinante
        for (let i = 0; i < n; i++) {
            // Crear matriz con la columna i reemplazada por constantes
            const matrixMod = matrix.map((row, idx) => [
                ...row.slice(0, i),
                constants[idx],
                ...row.slice(i + 1)
            ]);

            const det = this.determinant(matrixMod);
            const value = det / detA;
            solution[i] = value;

            steps.push({
                description: `x${i + 1} = det(A${i + 1}) / det(A) = ${det.toFixed(6)} / ${detA.toFixed(6)} = ${value.toFixed(6)}`
            });
        }

        return { solution, steps };
    }

    // Método de Sustitución
    substitution(matrix, constants) {
        const n = this.size;
        const steps = [];

        if (n !== 2) {
            return this.gauss(matrix, constants); // Para 3x3, usamos Gauss
        }

        // Para sistemas 2x2: a1*x + b1*y = c1, a2*x + b2*y = c2
        const [a1, b1] = matrix[0];
        const [a2, b2] = matrix[1];
        const [c1, c2] = constants;

        steps.push({
            description: `Sistema original:\n${a1}x + ${b1}y = ${c1}\n${a2}x + ${b2}y = ${c2}`
        });

        // Despejar x de la primera ecuación
        if (Math.abs(a1) < 1e-10) {
            return { error: "La primera ecuación no contiene x" };
        }

        steps.push({
            description: `Despejar x de la primera ecuación:\nx = (${c1} - ${b1}y) / ${a1}`
        });

        // Sustituir en la segunda ecuación
        const newCoeff = a2 - (a1 !== 0 ? (a2 / a1) * b1 : 0);
        const newConst = c2 - (a1 !== 0 ? (a2 / a1) * c1 : 0);

        steps.push({
            description: `Sustituir en la segunda ecuación:\n${newCoeff.toFixed(4)}y = ${newConst.toFixed(4)}`
        });

        if (Math.abs(newCoeff) < 1e-10) {
            return { error: "Sistema no tiene solución única" };
        }

        const y = newConst / newCoeff;
        const x = (c1 - b1 * y) / a1;

        steps.push({
            description: `Solución:\ny = ${y.toFixed(6)}\nx = ${x.toFixed(6)}`
        });

        return { solution: [x, y], steps };
    }

    // Calcular determinante (solo para 2x2 y 3x3)
    determinant(matrix) {
        const n = matrix.length;

        if (n === 2) {
            return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
        }

        if (n === 3) {
            const [a, b, c] = matrix[0];
            const [d, e, f] = matrix[1];
            const [g, h, i] = matrix[2];

            return (
                a * (e * i - f * h) -
                b * (d * i - f * g) +
                c * (d * h - e * g)
            );
        }

        return 0;
    }

    // Resolver el sistema con el método especificado
    solve(matrix, constants, method) {
        switch (method) {
            case 'gauss':
                return this.gauss(matrix, constants);
            case 'cramer':
                return this.cramer(matrix, constants);
            case 'substitution':
                return this.substitution(matrix, constants);
            default:
                return this.gauss(matrix, constants);
        }
    }
}

// Funciones para graficar
class GraphPlotter {
    static plotSystem(matrix, constants, solution, size) {
        const data = {
            labels: [],
            datasets: []
        };

        if (size === 2) {
            return GraphPlotter.plot2D(matrix, constants, solution);
        } else {
            return GraphPlotter.plot3D(matrix, constants, solution);
        }
    }

    static plot2D(matrix, constants, solution) {
        const xValues = [];
        const range = 10;

        for (let x = -range; x <= range; x += 0.1) {
            xValues.push(x);
        }

        const datasets = [];
        const colors = ['#667eea', '#764ba2'];

        // Para cada ecuación
        for (let i = 0; i < matrix.length; i++) {
            const [a, b] = matrix[i];
            const c = constants[i];
            const yValues = [];

            // y = (c - a*x) / b
            for (let x of xValues) {
                if (Math.abs(b) < 1e-10) {
                    // Línea vertical: x = c/a
                    if (Math.abs(x - c / a) < 0.2) {
                        yValues.push(x);
                    }
                } else {
                    yValues.push((c - a * x) / b);
                }
            }

            datasets.push({
                label: `Ecuación ${i + 1}: ${a}x + ${b}y = ${c}`,
                data: xValues.map((x, idx) => ({ x, y: yValues[idx] })),
                borderColor: colors[i],
                backgroundColor: colors[i] + '20',
                showLine: true,
                fill: false,
                borderWidth: 2,
                pointRadius: 0,
                tension: 0
            });
        }

        // Agregar punto de solución
        if (solution && solution.length >= 2) {
            datasets.push({
                label: `Solución (${solution[0].toFixed(4)}, ${solution[1].toFixed(4)})`,
                data: [{ x: solution[0], y: solution[1] }],
                backgroundColor: '#28a745',
                borderColor: '#28a745',
                pointRadius: 8,
                pointStyle: 'star',
                showLine: false
            });
        }

        return {
            datasets,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: 'Gráfica del Sistema 2x2'
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        position: 'center',
                        title: {
                            display: true,
                            text: 'x'
                        },
                        min: -10,
                        max: 10
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'y'
                        },
                        min: -10,
                        max: 10
                    }
                }
            }
        };
    }

    static plot3D(matrix, constants, solution) {
        // Para 3D, mostraremos una representación 2D de los planos
        const xValues = [];
        const range = 5;

        for (let x = -range; x <= range; x += 0.2) {
            xValues.push(x);
        }

        const datasets = [];
        const colors = ['#667eea', '#764ba2', '#ff6b6b'];

        // Para cada ecuación
        for (let i = 0; i < Math.min(matrix.length, 3); i++) {
            const [a, b, c] = matrix[i];
            const d = constants[i];
            const yValues = [];

            // Si c ≠ 0: y = (d - a*x - c*z) / b, tomando z=0
            for (let x of xValues) {
                if (Math.abs(b) < 1e-10) {
                    yValues.push(null);
                } else {
                    yValues.push((d - a * x) / b);
                }
            }

            datasets.push({
                label: `Plano ${i + 1}: ${a}x + ${b}y + ${c}z = ${d}`,
                data: xValues.map((x, idx) => ({ x, y: yValues[idx] })),
                borderColor: colors[i],
                backgroundColor: colors[i] + '20',
                showLine: true,
                fill: false,
                borderWidth: 2,
                pointRadius: 0,
                tension: 0
            });
        }

        // Agregar punto de solución
        if (solution && solution.length >= 2) {
            datasets.push({
                label: `Solución`,
                data: [{ x: solution[0], y: solution[1] }],
                backgroundColor: '#28a745',
                borderColor: '#28a745',
                pointRadius: 8,
                pointStyle: 'star',
                showLine: false
            });
        }

        return {
            datasets,
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    },
                    title: {
                        display: true,
                        text: 'Gráfica del Sistema 3x3 (Proyección 2D)'
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        title: {
                            display: true,
                            text: 'x'
                        },
                        min: -5,
                        max: 5
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'y'
                        },
                        min: -5,
                        max: 5
                    }
                }
            }
        };
    }
}
