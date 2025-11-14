function aboltus() {
    const n1 = Number(document.getElementById('1number').value);
    const n2 = Number(document.getElementById('2number').value);
    const n3 = Number(document.getElementById('3number').value);


    let largest = n1;
    if (n2 > largest) largest = n2;
    if (n3 > largest) largest = n3;


    let smallest = n1;
    if (n2 < smallest) smallest = n2;
    if (n3 < smallest) smallest = n3;

    document.getElementById('result1').textContent = "największa: " + largest;
    document.getElementById('result2').textContent = "najmniejsza: " + smallest;
}

let a = document.getElementById("check");
a.addEventListener("click", aboltus);