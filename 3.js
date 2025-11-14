function swap() {
    const n1 = document.getElementById("1word").value;
    const n2 = document.getElementById("2word").value;

    let l1 = n2[0];
    let l2 = n1[0];

    let n1new = n1.slice(1);
    let n2new = n2.slice(1);

    const result = l1 + n1new + "\n" + l2 + n2new;

    document.getElementById('result').textContent = "wynik: " + result;
}

let a = document.getElementById("do");
a.addEventListener("click", swap);