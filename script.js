document.addEventListener('DOMContentLoaded', () => {

    // Toggle details functionality
    const buttons = document.querySelectorAll('.toggle-btn');

    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const card = e.target.closest('.day-card');
            const details = card.querySelector('.details');

            if (details.classList.contains('hidden')) {
                details.classList.remove('hidden');
                e.target.textContent = '접기 -';
            } else {
                details.classList.add('hidden');
                e.target.textContent = '더 보기 +';
            }
        });
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });

    // Budget Calculator
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const flight = Number(document.getElementById('flight').value) || 0;
            const accommodation = Number(document.getElementById('accommodation').value) || 0;
            const transport = Number(document.getElementById('transport').value) || 0;

            // Function to sum all inputs by class name
            const sumInputs = (className) => {
                return Array.from(document.querySelectorAll(`.${className}`))
                    .reduce((sum, input) => sum + (Number(input.value) || 0), 0);
            };

            const food = sumInputs('food-cost');
            const activity = sumInputs('activity-cost');
            const shopping = sumInputs('shopping-cost');

            const total = flight + accommodation + transport + food + activity + shopping;

            // Format number with commas
            const formattedTotal = total.toLocaleString('ko-KR');

            const totalCostElement = document.getElementById('total-cost');
            totalCostElement.innerText = `${formattedTotal} 원`;

            // Simple animation
            totalCostElement.style.transform = "scale(1.1)";
            setTimeout(() => {
                totalCostElement.style.transform = "scale(1)";
            }, 200);
        });
    }

    console.log("충성! 코다리 개발부장, 계산기 기능도 장착 완료! 🐟💰");

    // Photo Upload Preview
    const photoInputs = document.querySelectorAll('.photo-input');

    photoInputs.forEach(input => {
        input.addEventListener('change', function (e) {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                const previewContainer = this.parentElement.nextElementSibling; // div.photo-preview

                reader.onload = function (event) {
                    previewContainer.innerHTML = `<img src="${event.target.result}" alt="여행 사진">`;
                }

                reader.readAsDataURL(file);
            }
        });
    });

    console.log("충성! 나비 디렉터, 사진 업로드 기능 준비 완료다냥! 😺📸");

    // Currency Converter
    const exchangeRateInput = document.getElementById('exchange-rate');
    const chfInput = document.getElementById('chf-input');
    const krwOutput = document.getElementById('krw-output');

    function calculateExchange() {
        const rate = Number(exchangeRateInput.value) || 0;
        const chf = Number(chfInput.value) || 0;
        const krw = chf * rate;

        krwOutput.value = krw.toLocaleString('ko-KR') + ' 원';
    }

    if (exchangeRateInput && chfInput) {
        exchangeRateInput.addEventListener('input', calculateExchange);
        chfInput.addEventListener('input', calculateExchange);
    }

    console.log("충성! 코다리, 환율 계산기도 가동 시작했습니다! 💸");
});
