// --- 10 KUNLIK TAYMER LOGIKASI ---
const TEN_DAYS_MS = 10 * 24 * 60 * 60 * 1000;
let endTime = localStorage.getItem('tournamentEndTime');

if (!endTime || Number(endTime) <= Date.now()) {
    endTime = Date.now() + TEN_DAYS_MS;
    localStorage.setItem('tournamentEndTime', endTime);
} else {
    endTime = Number(endTime);
}

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');

function updateTimer() {
    const now = Date.now();
    const diff = endTime - now;

    if (diff <= 0) {
        daysEl.textContent = '00';
        hoursEl.textContent = '00';
        minutesEl.textContent = '00';
        secondsEl.textContent = '00';
        clearInterval(timerInterval);
        return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
}

updateTimer();
const timerInterval = setInterval(updateTimer, 1000);


// --- RO'YXATDAN O'TISH MODALI ---
const modal = document.getElementById('registerModal');
const openBtns = document.querySelectorAll('.open-modal-btn');
const closeBtn = document.getElementById('closeModal');
const registerForm = document.getElementById('registerForm');
const successMsg = document.getElementById('successMsg');
const successText = document.getElementById('successText');

openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        registerForm.style.display = 'block';
        successMsg.classList.remove('show');
        registerForm.reset();
        modal.classList.add('active');
    });
});

closeBtn.addEventListener('click', () => {
    modal.classList.remove('active');
});

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.classList.remove('active');
    }
});

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const age = document.getElementById('age').value.trim();
    const teamName = document.getElementById('teamName').value.trim();

    registerForm.style.display = 'none';
    successText.innerHTML = `<strong>${firstName} ${lastName}</strong> (${age} yosh), sizning <strong>"${teamName}"</strong> jamoangiz turnirga muvaffaqiyatli ro'yxatdan o'tkazildi!`;
    successMsg.classList.add('show');
});