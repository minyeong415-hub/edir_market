document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const numbersDisplay = document.getElementById('numbers-display');
    const themeSwitch = document.getElementById('checkbox');

    const getBallColor = (number) => {
        if (number <= 10) return '#f4b73a'; // Yellow
        if (number <= 20) return '#3a85f4'; // Blue
        if (number <= 30) return '#e8453c'; // Red
        if (number <= 40) return '#8e8e93'; // Gray
        return '#28a745'; // Green
    };

    generateBtn.addEventListener('click', () => {
        numbersDisplay.innerHTML = '';
        const numbers = new Set();
        while (numbers.size < 6) {
            numbers.add(Math.floor(Math.random() * 45) + 1);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        sortedNumbers.forEach(number => {
            const circle = document.createElement('div');
            circle.className = 'number-circle';
            circle.textContent = number;
            circle.style.backgroundColor = getBallColor(number);
            numbersDisplay.appendChild(circle);
        });
    });

    themeSwitch.addEventListener('change', () => {
        document.body.classList.toggle('light-mode');
    });
});
