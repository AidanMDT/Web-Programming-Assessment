// FUNCTION TO CALCULATE TOTAL COST
function calculateTotal() {

    // GET VALUES FROM INPUTS
    let cost = document.getElementById("cost").value;
    let litres = document.getElementById("litres").value;

    // CALCULATE TOTAL
    let total = cost * litres;

    // DISPLAY RESULT (2 DECIMAL PLACES)
    document.getElementById("result").innerText = "Total: $" + total.toFixed(2);
}