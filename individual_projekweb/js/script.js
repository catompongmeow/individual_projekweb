// Simple Calculator

function calculate()
{
    let num1 = Number(document.getElementById("num1").value);
    let num2 = Number(document.getElementById("num2").value);
    let operator = document.getElementById("operator").value;

    let result;


    if (operator == "+")
    {
        result = num1 + num2;
    }

    else if (operator == "-")
    {
        result = num1 - num2;
    }

    else if (operator == "*")
    {
        result = num1 * num2;
    }

    else if (operator == "/")
    {
        if (num2 == 0)
        {
            result = "Cannot divide by zero";
        }

        else
        {
            result = num1 / num2;
        }
    }


    document.getElementById("calcResult").innerHTML =
    "Result: " + result;
}





// BMI Checker

function checkBMI()
{
    let weight = Number(document.getElementById("weight").value);
    let height = Number(document.getElementById("height").value);


    let bmi = weight / (height * height);


    let status;


    if (bmi < 18.5)
    {
        status = "Underweight";
    }

    else if (bmi < 25)
    {
        status = "Normal";
    }

    else if (bmi < 30)
    {
        status = "Overweight";
    }

    else
    {
        status = "Obese";
    }


    document.getElementById("bmiResult").innerHTML =
    "BMI: " + bmi.toFixed(2) + " (" + status + ")";
}





// Zakat Calculator

function calculateZakat()
{
    let income = Number(document.getElementById("income").value);


    // 2.5% zakat calculation

    let zakat = income * 0.025;


    document.getElementById("zakatResult").innerHTML =
    "Estimated Zakat: RM " + zakat.toFixed(2);

}





// Unit Converter Meter to Kilometer

function convertUnit()
{
    let meter = Number(document.getElementById("meter").value);


    let kilometer = meter / 1000;


    document.getElementById("convertResult").innerHTML =
    meter + " meter = " + kilometer + " km";

}