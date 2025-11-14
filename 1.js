function poletrojkata() {
    const first = parseFloat(document.getElementById("1strona").value);
    const second = parseFloat(document.getElementById("2strona").value);
    const third = parseFloat(document.getElementById("3strona").value);


    if (first + second > third &&
        first + third > second &&
        second + third > first) {

        const obwod = first + second + third;
        const s = obwod / 2;


        const pole = Math.sqrt(s * (s - first) * (s - second) * (s - third));

        document.getElementById('result').textContent = "Pole: " + pole.toFixed(2);
    } else {
        alert("Podane wartości nie tworzą trójkąta.");
    }
}

let a = document.getElementById("calc");
a.addEventListener("click", poletrojkata);