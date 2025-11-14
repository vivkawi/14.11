function random() {
    const x = document.getElementById('1');


    const randomnumber = Math.floor(Math.random() * 100) + 1;


    if (randomnumber < 34) {
        x.style.background = 'red';
    } else if (randomnumber >= 34 && randomnumber < 67) {
        x.style.background = 'blue';
    } else {
        x.style.background = 'green';
    }
}

let a = document.getElementById("ran");
a.addEventListener("click", random);