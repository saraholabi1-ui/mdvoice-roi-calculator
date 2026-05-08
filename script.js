function animateValue(elementId, start, end, duration, isCurrency = false) {

    let startTimestamp = null;

    const step = (timestamp) => {

        if (!startTimestamp) {
            startTimestamp = timestamp;
        }

        const progress = Math.min(
            (timestamp - startTimestamp) / duration,
            1
        );

        const currentValue =
            Math.floor(progress * (end - start) + start);

        const formattedValue = isCurrency
            ? "$" + currentValue.toLocaleString()
            : currentValue.toLocaleString();

        document.getElementById(elementId).textContent =
            formattedValue;

        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };

    window.requestAnimationFrame(step);
}



function calculateResults() {

    const physicians =
        Number(document.getElementById("physicians").value);

    const patients =
        Number(document.getElementById("patients").value);

    const docTime =
        Number(document.getElementById("docTime").value);

    const revenue =
        Number(document.getElementById("revenue").value);



    if (
        physicians === 0 ||
        patients === 0 ||
        docTime === 0 ||
        revenue === 0
    ) {
        return;
    }



    const yearlyPatients =
        patients * 220 * physicians;

    const yearlyDocumentationHours =
        (yearlyPatients * docTime) / 60;



    const physicianHourlyValue = 250;



    const yearlyRevenueLoss =
        yearlyDocumentationHours *
        physicianHourlyValue;



    const efficiencyRecoveryRate = 0.65;



    const potentialSavings =
        yearlyRevenueLoss *
        efficiencyRecoveryRate;



    animateValue(
        "hoursResult",
        0,
        yearlyDocumentationHours,
        800
    );



    animateValue(
        "revenueResult",
        0,
        yearlyRevenueLoss,
        1000,
        true
    );



    animateValue(
        "savingsResult",
        0,
        yearlyDocumentationHours *
        efficiencyRecoveryRate,
        1200
    );



    animateValue(
        "impactSummaryValue",
        0,
        potentialSavings,
        1400,
        true
    );

}



/* LIVE INPUT LISTENERS */

const inputs = document.querySelectorAll("input");

inputs.forEach((input) => {

    input.addEventListener("input", calculateResults);

});