let id1 = document.getElementById("num1");
let id2 = document.getElementById("num2");
let result = document.getElementById("result");

function kali() {
    let num1 = parseFloat(id1.value);
    let num2 = parseFloat(id2.value);
    let hasil = num1 * num2;
    result.textContent = "The Result Is : " + hasil;
}

function bagi() {
    let num1 = parseFloat(id1.value);
    let num2 = parseFloat(id2.value);
    let hasil = num1 / num2;
    result.textContent = "The Result Is : " + hasil;
}