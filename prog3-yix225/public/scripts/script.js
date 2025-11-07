
document.addEventListener('DOMContentLoaded', function() {

    highlightCurrentDay();
    arrowClick();
});
// window.onload = function() {
//     highlightCurrentDay();
//     arrowClick();
// };

function highlightCurrentDay() {
    const currentDay = new Date();
    const day = new Date().getDay();
    const month = new Date().getMonth()+1;
    const year = new Date().getFullYear();
    
    const currentDayCell = document.getElementById(`day-${year}-${month}-${day}`);
    if (currentDayCell) {
        currentDayCell.classList.add('current-day');
    }
    
}

function arrowClick() {
    const backYearBtn = document.getElementById('backyear');
    const forwYearBtn = document.getElementById('forwardyear');
    const backMonthBtn = document.getElementById('backmonth');
    const forwMonthBtn = document.getElementById('forwardmonth');
    if (backYearBtn) {
        backYearBtn.addEventListener('click', function() {
            navigateApp('/backyear');
        });
    }
    if (forwYearBtn) {
        forwYearBtn.addEventListener('click', function() {
            navigateApp('/forwardyear');
        });
    }
    if (backMonthBtn) {
        backMonthBtn.addEventListener('click', function() {
            navigateApp('/backmonth');
        });
    }
    if (forwMonthBtn) {
        forwMonthBtn.addEventListener('click', function() {
            navigateApp('/forwardmonth');
        });
    }
}

function navigateApp(direction) {
    const currentDate = new Date();
    const currentMonth = currentDate.getMonth() + 1;
    const currentYear = currentDate.getFullYear();

    let month = currentMonth;
    let year = currentYear;

    if (direction.includes('month')) {
        // Extract month and year from the direction parameter
        const match = direction.match(/month=(\d+)&year=(\d+)/);
        if (match) {
            month = parseInt(match[1]);
            year = parseInt(match[2]);
        }
    }

    const url = `/calendar?month=${month}&year=${year}`;
    window.location.href = url;
}
