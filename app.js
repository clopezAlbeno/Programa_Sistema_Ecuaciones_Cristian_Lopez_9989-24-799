// Aplicación principal
let currentSystemSize = 2;
let currentMethod = 'gauss';
let chart = null;

document.addEventListener('DOMContentLoaded', () => {
    // Event listeners para cambiar tamaño del sistema
    document.querySelectorAll('input[name="systemSize"]').forEach(radio => {
        radio.addEventListener('change', (e) => {
            currentSystemSize = parseInt(e.target.value);
            renderEquationsForm();
            clearResults();
        });
    });

    // Event listener para cambiar método
    document.getElementById('method').addEventListener('change', (e) => {
        currentMethod = e.target.value;
    });

    // Event listeners para botones
    document.getElementById('solveBtn').addEventListener('click', solveSystem);
    document.getElementById('clearBtn').addEventListener('click', clearAll);

    // Renderizar formulario inicial
    renderEquationsForm();
});

function renderEquationsForm() {
    const container = document.getElementById('equationsForm');
    container.innerHTML = '';

    // Crear título
    const title = document.createElement('h3');
    title.textContent = `Sistema ${currentSystemSize}x${currentSystemSize}`;
    container.appendChild(title);

    const variables = ['x', 'y', 'z'];

    for (let i = 0; i < currentSystemSize; i++) {
        const equationDiv = document.createElement('div');
        equationDiv.className = 'equation';

        const title = document.createElement('div');
        title.className = 'equation-title';
        title.textContent = `Ecuación ${i + 1}`;
        equationDiv.appendChild(title);

        const inputsRow = document.createElement('div');
        inputsRow.className = 'inputs-row';

        // Inputs para coeficientes
        for (let j = 0; j < currentSystemSize; j++) {
            // Input para coeficiente
            const inputGroup = document.createElement('div');
            inputGroup.className = 'input-group';

            const label = document.createElement('label');
            label.textContent = `${variables[j]}`;
            inputGroup.appendChild(label);

            const input = document.createElement('input');
            input.type = 'number';
            input.id = `eq${i}_coef${j}`;
            input.placeholder = '0';
            input.step = '0.01';
            inputGroup.appendChild(input);
            inputsRow.appendChild(inputGroup);

            // Operador
            if (j < currentSystemSize - 1) {
                const operator = document.createElement('div');
                operator.className = 'operator';
                operator.textContent = '+';
                inputsRow.appendChild(operator);
            }
        }

        // Signo igual
        const equalSign = document.createElement('div');
        equalSign.className = 'equal-sign';
        equalSign.textContent = '=';
        inputsRow.appendChild(equalSign);

        // Resultado
        const resultGroup = document.createElement('div');
        resultGroup.className = 'input-group';
        const resultLabel = document.createElement('label');
        resultLabel.textContent = 'Resultado';
        resultGroup.appendChild(resultLabel);

        const resultInput = document.createElement('input');
        resultInput.type = 'number';
        resultInput.id = `eq${i}_result`;
        resultInput.placeholder = '0';
        resultInput.step = '0.01';
        resultGroup.appendChild(resultInput);
        inputsRow.appendChild(resultGroup);

        equationDiv.appendChild(inputsRow);
        container.appendChild(equationDiv);
    }
}

function solveSystem() {
    const resultsDiv = document.getElementById('results');
    const stepsDiv = document.getElementById('stepsContent');

    // Leer coeficientes y constantes
    const matrix = [];
    const constants = [];
    const variables = ['x', 'y', 'z'];

    try {
        for (let i = 0; i < currentSystemSize; i++) {
            const row = [];
            for (let j = 0; j < currentSystemSize; j++) {
                const value = parseFloat(document.getElementById(`eq${i}_coef${j}`).value) || 0;
                row.push(value);
            }
            const constant = parseFloat(document.getElementById(`eq${i}_result`).value) || 0;
            matrix.push(row);
            constants.push(constant);
        }

        // Validar que la matriz no sea cero
        let hasNonZero = false;
        for (let row of matrix) {
            for (let val of row) {
                if (Math.abs(val) > 1e-10) {
                    hasNonZero = true;
                    break;
                }
            }
        }

        if (!hasNonZero) {
            resultsDiv.innerHTML = '<div class="error-message">Error: Ingresa al menos un coeficiente diferente de cero</div>';
            stepsDiv.innerHTML = '<p class="placeholder">Los pasos aparecerán aquí</p>';
            return;
        }

        // Resolver sistema
        const solver = new EquationSystem(currentSystemSize);
        const result = solver.solve(matrix, constants, currentMethod);

        if (result.error) {
            resultsDiv.innerHTML = `<div class="error-message">❌ ${result.error}</div>`;
            stepsDiv.innerHTML = '<p class="placeholder">No hay pasos para un sistema sin solución única</p>';
            return;
        }

        // Mostrar resultados
        displayResults(result.solution, variables);

        // Mostrar pasos
        displaySteps(result.steps, currentMethod);

        // Graficar
        plotGraph(matrix, constants, result.solution);

    } catch (error) {
        resultsDiv.innerHTML = `<div class="error-message">❌ Error: ${error.message}</div>`;
        stepsDiv.innerHTML = '<p class="placeholder">Error al procesar el sistema</p>';
    }
}

function displayResults(solution, variables) {
    const resultsDiv = document.getElementById('results');
    let html = '<div class="solution">';
    html += '<div class="solution-title">✓ Solución Encontrada</div>';

    for (let i = 0; i < solution.length; i++) {
        html += `<div class="solution-item">
            <span>${variables[i]} =</span>
            <span class="solution-value">${solution[i].toFixed(6)}</span>
        </div>`;
    }

    html += '</div>';

    // Verificación
    html += '<div class="solution">';
    html += '<div class="solution-title">Verificación del Sistema</div>';

    const matrix = [];
    const constants = [];
    for (let i = 0; i < currentSystemSize; i++) {
        const row = [];
        for (let j = 0; j < currentSystemSize; j++) {
            const value = parseFloat(document.getElementById(`eq${i}_coef${j}`).value) || 0;
            row.push(value);
        }
        const constant = parseFloat(document.getElementById(`eq${i}_result`).value) || 0;
        matrix.push(row);
        constants.push(constant);
    }

    for (let i = 0; i < matrix.length; i++) {
        let sum = 0;
        for (let j = 0; j < solution.length; j++) {
            sum += matrix[i][j] * solution[j];
        }
        const error = Math.abs(sum - constants[i]);
        const status = error < 1e-6 ? '✓' : '✗';
        html += `<div class="solution-item">
            <span>Ecuación ${i + 1}: ${sum.toFixed(6)} ≈ ${constants[i]} ${status}</span>
        </div>`;
    }

    html += '</div>';
    resultsDiv.innerHTML = html;
}

function displaySteps(steps, method) {
    const stepsDiv = document.getElementById('stepsContent');
    let html = '';

    if (method === 'cramer') {
        html += '<div class="step"><div class="step-number">Método: Regla de Cramer</div></div>';
    } else if (method === 'gauss') {
        html += '<div class="step"><div class="step-number">Método: Eliminación de Gauss</div></div>';
    } else if (method === 'substitution') {
        html += '<div class="step"><div class="step-number">Método: Sustitución</div></div>';
    }

    steps.forEach((step, index) => {
        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';

        const stepNumber = document.createElement('div');
        stepNumber.className = 'step-number';
        stepNumber.textContent = `Paso ${index + 1}`;

        const stepContent = document.createElement('div');
        stepContent.className = 'step-content';

        if (step.description) {
            const desc = document.createElement('div');
            desc.textContent = step.description;
            stepContent.appendChild(desc);
        }

        if (step.matrix) {
            const matrixDiv = document.createElement('div');
            matrixDiv.className = 'formula';
            matrixDiv.innerHTML = formatMatrix(step.matrix, step.constants);
            stepContent.appendChild(matrixDiv);
        }

        stepDiv.appendChild(stepNumber);
        stepDiv.appendChild(stepContent);
        html += stepDiv.outerHTML;
    });

    stepsDiv.innerHTML = html;
}

function formatMatrix(matrix, constants) {
    let html = 'Matriz aumentada:<br>';
    html += '<table style="width:100%; border-collapse: collapse;">';

    for (let i = 0; i < matrix.length; i++) {
        html += '<tr style="border-bottom: 1px solid #ccc;">';
        for (let j = 0; j < matrix[i].length; j++) {
            const val = matrix[i][j].toFixed(4);
            html += `<td style="padding: 5px; text-align: center; border-right: 1px solid #eee;">${val}</td>`;
        }
        html += `<td style="padding: 5px; text-align: center; font-weight: bold;">|</td>`;
        html += `<td style="padding: 5px; text-align: center;">${constants[i].toFixed(4)}</td>`;
        html += '</tr>';
    }

    html += '</table>';
    return html;
}

function plotGraph(matrix, constants, solution) {
    const container = document.getElementById('solutionChart');

    if (chart) {
        chart.destroy();
    }

    const graphData = GraphPlotter.plotSystem(matrix, constants, solution, currentSystemSize);

    chart = new Chart(container, {
        type: 'scatter',
        data: {
            datasets: graphData.datasets
        },
        options: graphData.options
    });
}

function clearResults() {
    document.getElementById('results').innerHTML = '<p class="placeholder">Completa las ecuaciones y presiona "Resolver"</p>';
    document.getElementById('stepsContent').innerHTML = '<p class="placeholder">Los pasos aparecerán aquí</p>';

    if (chart) {
        chart.destroy();
        chart = null;
    }
}

function clearAll() {
    // Limpiar inputs
    document.querySelectorAll('input[type="number"]').forEach(input => {
        input.value = '';
    });

    clearResults();
}
