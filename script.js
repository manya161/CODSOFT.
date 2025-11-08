// Get display element
const display = document.getElementById('display');

// Get all buttons
const buttons = document.querySelectorAll('.btn');

// Variable to store user input
let currentInput = '';

// Add event listeners to buttons
buttons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.getAttribute('data-value');

        // Clear input
        if (button.id === 'clear') {
            currentInput = '';
            display.value = '';
        }
        // Calculate result
        else if (button.id === 'equals') {
            try {
                // Evaluate the expression safely
                display.value = eval(currentInput);
                currentInput = display.value;
            } catch (error) {
                display.value = 'Error';
                currentInput = '';
            }
        }
        // Append number/operator to input
        else {
            currentInput += value;
            display.value = currentInput;
        }
    });
});
