/*
    ATEC
    Turma - TPSI0226
    UC0617
    Projeto — Calculadora de IMC com Interface Web com versionamento Git/GitHub

    Formando: Melânio Soares Francisco
    Data: 2026-05-08
*/

document.addEventListener("DOMContentLoaded", function () {
    const weight = document.querySelector("#txtWeight");
    const height = document.querySelector("#txtHeight");
    const calculate = document.querySelector("#btnCalculate");
    const result = document.querySelector("#divResult");
    const footer = document.querySelector("#divFooter");

    footer.innerHTML = `<small>&copy; ${new Date().getFullYear()} 
                        By Melânio Soares Francisco
                        | ATEC - TPSI0226 - UC0617</small>`;

    calculate.addEventListener("click", function () {
        const dbWeight = parseFloat(weight.value);
        const dbHeight = parseFloat(height.value);

        const bmi = calculateBMI(dbWeight, dbHeight);

        if (bmi === "Entrada inválida")
            showError("Por favor, introduza valores válidos.");
        else {
            const category = getBMICategory(bmi);
            showResult(bmi, category);
        }
    });

    function showResult(bmi, category) {
        result.innerHTML = `
            <div class="alert alert-success">
                <strong>IMC:</strong> ${bmi.toFixed(2)} <br>
                <strong>Categoria:</strong> ${category}
            </div>
        `;
    }

    function showError(message) {
        result.innerHTML = `
            <div class="alert alert-danger">
                ${message}
            </div>
        `;
    }
});