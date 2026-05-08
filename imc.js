function validateNumber(inputValue) {
    return !isNaN(inputValue) && inputValue > 0;
}

function calculateBMI(weight, height) {
    if (!validateNumber(weight) || !validateNumber(height))
        return "Entrada inválida";
    return weight / (height * height);
}

function getBMICategory(bmi) {
    if (!validateNumber(bmi))
        return "Entrada inválida";

    if (bmi < 16.0)
        return "Magreza grave";
    else if (bmi < 17.0)
        return "Magreza moderada";
    else if (bmi < 18.5)
        return "Magreza leve";
    else if (bmi < 25.0)
        return "Peso normal";
    else if (bmi < 30.0)
        return "Pré-obesidade (Sobrepeso)";
    else if (bmi < 35.0)
        return "Obesidade Grau I";
    else if (bmi < 40.0)
        return "Obesidade Grau II";
    else
        return "Obesidade Grau III (Mórbida)";
}