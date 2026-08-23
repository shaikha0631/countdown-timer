/* =========================================================
   AGE / COUNTDOWN TIMER
========================================================= */

let isDOBOpen = false;
let dateOfBirth = null;
let ageInterval = null;


/* =========================================================
   ELEMENTS
========================================================= */

const settingIcon = document.getElementById("settingicon");
const settingContent = document.getElementById("settingcontent");

const initialText = document.getElementById("initialtxt");
const afterDOBText = document.getElementById("afterDObtxt");

const dobButton = document.getElementById("dobbtn");
const dobInput = document.getElementById("dobInput");

const yearEl = document.getElementById("year");
const monthEl = document.getElementById("month");
const dayEl = document.getElementById("day");
const hourEl = document.getElementById("hour");
const minEl = document.getElementById("min");
const secEl = document.getElementById("sec");


/* =========================================================
   TWO DIGIT NUMBER
========================================================= */

const makeTwoDigitNumber = (number) => {
    return number > 9 ? number : `0${number}`;
};


/* =========================================================
   SMOOTH NUMBER ANIMATION
========================================================= */

const animateNumber = (element, value) => {

    if (!element) return;

    const newValue = makeTwoDigitNumber(value);

    if (element.textContent === newValue) {
        return;
    }

    element.classList.remove("number-update");

    // Restart animation
    void element.offsetWidth;

    element.textContent = newValue;

    element.classList.add("number-update");
};


/* =========================================================
   OPEN / CLOSE SETTINGS
========================================================= */

const toggleDateOfBirthSelector = () => {

    if (!settingContent) return;

    isDOBOpen = !isDOBOpen;

    if (isDOBOpen) {

        settingContent.classList.remove("hide");

        settingContent.classList.remove("settings-close");

        settingContent.classList.add("settings-open");

        if (settingIcon) {
            settingIcon.classList.add("settings-active");
        }

    } else {

        settingContent.classList.remove("settings-open");

        settingContent.classList.add("settings-close");

        if (settingIcon) {
            settingIcon.classList.remove("settings-active");
        }

        setTimeout(() => {
            if (!isDOBOpen) {
                settingContent.classList.add("hide");
            }
        }, 350);
    }
};


/* =========================================================
   CALCULATE AGE
========================================================= */

const ageUpdate = () => {

    if (!dateOfBirth) return;

    const currentDate = new Date();

    if (dateOfBirth > currentDate) {
        return;
    }

    let years =
        currentDate.getFullYear() -
        dateOfBirth.getFullYear();

    let months =
        currentDate.getMonth() -
        dateOfBirth.getMonth();

    let days =
        currentDate.getDate() -
        dateOfBirth.getDate();

    let hours =
        currentDate.getHours() -
        dateOfBirth.getHours();

    let minutes =
        currentDate.getMinutes() -
        dateOfBirth.getMinutes();

    let seconds =
        currentDate.getSeconds() -
        dateOfBirth.getSeconds();


    /* Fix seconds */

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }


    /* Fix minutes */

    if (minutes < 0) {
        minutes += 60;
        hours--;
    }


    /* Fix hours */

    if (hours < 0) {
        hours += 24;
        days--;
    }


    /* Fix days */

    if (days < 0) {

        const previousMonth =
            new Date(
                currentDate.getFullYear(),
                currentDate.getMonth(),
                0
            );

        days += previousMonth.getDate();

        months--;
    }


    /* Fix months */

    if (months < 0) {
        months += 12;
        years--;
    }


    /* =====================================================
       UPDATE WITH ANIMATION
    ===================================================== */

    animateNumber(yearEl, years);
    animateNumber(monthEl, months);
    animateNumber(dayEl, days);
    animateNumber(hourEl, hours);
    animateNumber(minEl, minutes);
    animateNumber(secEl, seconds);
};


/* =========================================================
   SHOW AGE SECTION
========================================================= */

const showAgeSection = () => {

    if (initialText) {

        initialText.classList.remove("text-hide");

        initialText.classList.add("text-fade-out");

        setTimeout(() => {
            initialText.classList.add("hide");
        }, 450);
    }


    if (afterDOBText) {

        afterDOBText.classList.remove("hide");

        setTimeout(() => {
            afterDOBText.classList.remove("text-fade-out");
            afterDOBText.classList.add("text-fade-in");
        }, 100);
    }
};


/* =========================================================
   SET DOB
========================================================= */

const setDOBHandler = () => {

    if (!dobInput) return;

    const dateString = dobInput.value;


    /* No date */

    if (!dateString) {

        dateOfBirth = null;

        if (afterDOBText) {
            afterDOBText.classList.add("hide");
        }

        if (initialText) {
            initialText.classList.remove("hide");
            initialText.classList.remove("text-fade-out");
        }

        clearInterval(ageInterval);

        return;
    }


    const selectedDate = new Date(`${dateString}T00:00:00`);

    const currentDate = new Date();


    /* Future date validation */

    if (selectedDate > currentDate) {

        alert("Please select a valid date of birth.");

        return;
    }


    dateOfBirth = selectedDate;


    /* Save date */

    localStorage.setItem(
        "dateOfBirth",
        dateString
    );


    /* Show content */

    showAgeSection();


    /* First update */

    ageUpdate();


    /* Clear old interval */

    clearInterval(ageInterval);


    /* Update every second */

    ageInterval = setInterval(() => {
        ageUpdate();
    }, 1000);


    /* Close settings */

    if (isDOBOpen) {
        toggleDateOfBirthSelector();
    }
};


/* =========================================================
   LOAD SAVED DOB
========================================================= */

const loadSavedDOB = () => {

    const savedDOB =
        localStorage.getItem("dateOfBirth");

    if (!savedDOB) {
        return;
    }

    if (dobInput) {
        dobInput.value = savedDOB;
    }

    dateOfBirth =
        new Date(`${savedDOB}T00:00:00`);

    showAgeSection();

    ageUpdate();

    clearInterval(ageInterval);

    ageInterval =
        setInterval(ageUpdate, 1000);
};


/* =========================================================
   SETTINGS ICON
========================================================= */

if (settingIcon) {

    settingIcon.addEventListener(
        "click",
        toggleDateOfBirthSelector
    );
}


/* =========================================================
   DOB BUTTON
========================================================= */

if (dobButton) {

    dobButton.addEventListener(
        "click",
        setDOBHandler
    );
}


/* =========================================================
   ENTER KEY SUPPORT
========================================================= */

if (dobInput) {

    dobInput.addEventListener(
        "keydown",
        (event) => {

            if (event.key === "Enter") {

                event.preventDefault();

                setDOBHandler();
            }
        }
    );
}


/* =========================================================
   START
========================================================= */

loadSavedDOB();