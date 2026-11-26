const countLabel = document.getElementById('countLabel');
const decreaseBtn = document.getElementById('decreaseBtn');
const resetBtn = document.getElementById('resetBtn');
const increaseBtn = document.getElementById('increaseBtn');

let count = 0;

function updateCount() {
    countLabel.textContent = count;
}

decreaseBtn.addEventListener('click', () => {
    count--;
    updateCount();
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateCount();
});

increaseBtn.addEventListener('click', () => {
    count++;
    updateCount();
});

updateCount();