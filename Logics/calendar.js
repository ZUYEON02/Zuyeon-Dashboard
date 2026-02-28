const calendarBody = document.getElementById("calendar-body");
const currentMonthYear = document.getElementById("currentMonthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const focusedDateDisplayCal = document.getElementById("focused-date");

let date = new Date();

function renderCalendar() {
    calendarBody.innerHTML = "";
    const viewYear = date.getFullYear();
    const viewMonth = date.getMonth();

    currentMonthYear.innerText = `${viewYear}년 ${viewMonth + 1}월`;

    const prevLast = new Date(viewYear, viewMonth, 0);
    const thisLast = new Date(viewYear, viewMonth + 1, 0);

    const PLDate = prevLast.getDate();
    const PLDay = prevLast.getDay();

    const TLDate = thisLast.getDate();
    const TLDay = thisLast.getDay();

    const prevDates = [];
    const thisDates = [...Array(TLDate + 1).keys()].slice(1);
    const nextDates = [];

    if (PLDay !== 6) {
        for (let i = 0; i < PLDay + 1; i++) {
            prevDates.unshift(PLDate - i);
        }
    }

    for (let i = 1; i < 7 - TLDay; i++) {
        nextDates.push(i);
    }

    const dates = prevDates.concat(thisDates, nextDates);
    const firstDateIndex = dates.indexOf(1);
    const lastDateIndex = dates.lastIndexOf(TLDate);

    dates.forEach((dateNum, i) => {
        if (i % 7 === 0) {
            const tr = document.createElement("tr");
            calendarBody.appendChild(tr);
        }
        
        const currentTr = calendarBody.lastChild;
        const td = document.createElement("td");
        td.innerText = dateNum;

        const condition = i >= firstDateIndex && i <= lastDateIndex ? 'this' : 'other';
        td.classList.add(condition);

        const today = new Date();
        if (viewMonth === today.getMonth() && viewYear === today.getFullYear() && dateNum === today.getDate() && condition === 'this') {
            td.classList.add("today");
        }

        td.addEventListener("click", () => {
            document.querySelectorAll("#calendar td").forEach(el => el.classList.remove("selected"));
            td.classList.add("selected");
            const dateStr = `${viewYear}-${viewMonth + 1}-${dateNum}`;
            if (focusedDateDisplayCal) {
                focusedDateDisplayCal.innerText = dateStr;
            }
            if (window.updateSelectedDate) {
                window.updateSelectedDate(dateStr);
            }
        });

        currentTr.appendChild(td);
    });
}

prevMonthBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() - 1);
    renderCalendar();
});

nextMonthBtn.addEventListener("click", () => {
    date.setMonth(date.getMonth() + 1);
    renderCalendar();
});

renderCalendar();
