function calculateBMI() {
    const weight = parseFloat(document.getElementById("weight").value);
    const height = parseFloat(document.getElementById("height").value);
    const result = document.getElementById("result");

    // validation
    if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
        result.innerHTML = "<span style='color:red;'>Please enter valid positive values!</span>";
        return;
    }

    // cm → meter
    let h = height / 100;

    let bmi = (weight / (h * h)).toFixed(2);

    let category = "";

    if (bmi < 18.5) {
        category = "<span class='underweight'>Underweight</span>";
    } 
    else if (bmi <= 24.9) {
        category = "<span class='normal'>Normal</span>";
    } 
    else if (bmi <= 29.9) {
        category = "<span class='overweight'>Overweight</span>";
    } 
    else {
        category = "<span class='obese'>Obese</span>";
    }

    result.innerHTML = `Your BMI: <b>${bmi}</b><br>Category: ${category}`;
}