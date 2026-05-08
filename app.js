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
        console.log("Click no botão de cálculo...");
        result.innerHTML = `
            <p>Clicou no botão de cálculo. Calculando...</p>
        `;
    });

});