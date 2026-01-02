const form = document.getElementById("calcForm");

form.addEventListener("submit", function(event) {
    event.preventDefault(); // bloque le rechargement de la page

    const n1 = document.getElementById("num1").value.trim();
    const n2 = document.getElementById("num2").value.trim();
    const error = document.getElementById("error");

    error.textContent = "";

    if (n1 === "" || n2 === "") {
        error.textContent = "Veuillez remplir tous les champs.";
        return;
    }

    if (isNaN(n1) || isNaN(n2)) {
        error.textContent = "Veuillez entrer uniquement des nombres.";
        return;
    }

    const a = parseFloat(n1);
    const b = parseFloat(n2);

    document.getElementById("somme").textContent = a + b;
    document.getElementById("difference").textContent = a - b;
    document.getElementById("produit").textContent = a * b;

    if (b === 0) {
        document.getElementById("quotient").textContent = "Erreur";
        error.textContent = "Division par zéro impossible.";
    } else {
        document.getElementById("quotient").textContent = (a / b).toFixed(2);
    }
});
