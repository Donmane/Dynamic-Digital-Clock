document.addEventListener("DOMContentLoaded",function () {
    const clock = document.getElementById("time")
    const freeze = document.getElementById("freeze")
    function updateclock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const seconds = now.getSeconds();
        clock.textContent = `${hours}:${minutes}:${seconds}`
    }
    let playinterval = null;
    let isRunning = false;
    function startClock() {
        updateclock()
        playinterval = setInterval(updateclock, 1000)
        isRunning = true;
        freeze.textContent = "Pause"
    }
    function stopClock() {
        clearInterval(playinterval)
        isRunning = false;
        freeze.textContent = "Resume"
    }
    startClock()

    freeze.addEventListener('click', function () {
        if (isRunning) {
            stopClock()
        }else{
            startClock()
        }
    })
})