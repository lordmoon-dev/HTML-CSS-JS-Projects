let hr = document.getElementById('hour');
let min = document.getElementById('minute');
let sec = document.getElementById('second');

function dispayTime() {
    let time = new Date();
    let ss = time.getSeconds() * 6;
    let mm = time.getMinutes() * 6;
    let hh = time.getHours() * 30 + (mm / 12);

    sec.style.transform = `rotate(${ss}deg)`;
    min.style.transform = `rotate(${mm}deg)`;
    hr.style.transform = `rotate(${hh}deg)`;
}

setInterval(dispayTime, 1000);