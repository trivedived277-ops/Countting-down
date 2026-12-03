
/* =================================
   UNTIL WE MEET AGAIN
   Live Countdown Engine
================================= */

// Meeting date and time
// Time zone: India Standard Time (UTC +05:30)

const meetingDate = new Date("2027-01-13T19:20:00+05:30").getTime();

// Countdown elements
const daysElement = document.getElementById("days");
const hoursElement = document.getElementById("hours");
const minutesElement = document.getElementById("minutes");
const secondsElement = document.getElementById("seconds");

const countdownElement = document.getElementById("countdown");
const captionElement = document.querySelector(".countdown-caption");

// Add leading zero where necessary
function formatTime(value) {
    return String(value).padStart(2, "0");
}

// Update countdown
function updateCountdown() {

    const currentTime = Date.now();

    const difference = meetingDate - currentTime;

    // Meeting has arrived!
    if (difference <= 0) {

        daysElement.textContent = "000";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        captionElement.textContent =
            "The waiting is over. It's time to meet! ♡";

        return;
    }

    // Calculate remaining time
    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    // Display values
    daysElement.textContent = String(days).padStart(3, "0");

    hoursElement.textContent = formatTime(hours);

    minutesElement.textContent = formatTime(minutes);

    secondsElement.textContent = formatTime(seconds);
}

// Run immediately
updateCountdown();

// Refresh every second
const countdownInterval = setInterval(() => {

    if (Date.now() >= meetingDate) {
        clearInterval(countdownInterval);
    }

    updateCountdown();

}, 1000);
