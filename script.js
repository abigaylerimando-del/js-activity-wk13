document.addEventListener("DOMContentLoaded", function() {
    const button = document.getElementById("btn");

    button.addEventListener("click", function() {
        const name = document.getElementById("name").value;
        const age = document.getElementById("age").value;
        const color = document.getElementById("color").value;

        document.getElementById("result").textContent = 
            `Hello, ${name}! You are ${age} years old and your favorite color is ${color}.`;
    });
});