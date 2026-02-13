let time = 0;
let timer = null;
let running = false;

 
function formatTime(t) {
    let hrs = Math.floor(t / 3600);
    let mins = Math.floor((t % 3600) / 60);
    let secs = t % 60;

    return (
        (hrs < 10 ? "0" + hrs : hrs) + ":" +
        (mins < 10 ? "0" + mins : mins) + ":" +
        (secs < 10 ? "0" + secs : secs)
    );
}
 
document.getElementById("startBtn").onclick = function () {
    if (!running) {
        running = true;
        this.innerText = "Pause";

        timer = setInterval(() => {
            time++;
            document.getElementById("timeDisplay").innerText = formatTime(time);
        }, 1000);
    } else {
        running = false;
        this.innerText = "Start";
        clearInterval(timer);
    }
};

 
document.getElementById("resetBtn").onclick = function () {
    running = false;
    clearInterval(timer);
    time = 0;

    document.getElementById("timeDisplay").innerText = "00:00:00";
    document.getElementById("startBtn").innerText = "Start";
    document.getElementById("lapList").innerHTML = "";
};

 
document.getElementById("lapBtn").onclick = function () {
    let lapItem = document.createElement("li");
    lapItem.innerText = formatTime(time);
    document.getElementById("lapList").appendChild(lapItem);
};

 
document.getElementById("themeBtn").onclick = function () {
    document.body.classList.toggle("dark");

    this.innerText = document.body.classList.contains("dark") ? "☀️" : "🌙";
};