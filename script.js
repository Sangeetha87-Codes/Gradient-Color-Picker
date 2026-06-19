
        const color1 = document.getElementById('color1');
        const color2 = document.getElementById('color2');
        const gradientCode = document.getElementById('gradientCode');

        function updateGradient() {
            const gradient = `linear-gradient(135deg, ${color1.value}, ${color2.value})`;

            document.body.style.background = gradient;
            gradientCode.textContent = gradient;
        }

        color1.addEventListener('input', updateGradient);
        color2.addEventListener('input', updateGradient);

        function copyGradient() {
            navigator.clipboard.writeText(gradientCode.textContent);
            alert("Gradient copied!");
        }

        // Initialize
        updateGradient();
