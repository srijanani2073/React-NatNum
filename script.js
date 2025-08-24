// Natural Numbers Generator using React
const { useState, useEffect } = React;
const { createRoot } = ReactDOM;

// Main App Component
function NaturalNumbersApp() {
    const [startNumber, setStartNumber] = useState(1);
    const [endNumber, setEndNumber] = useState(10);
    const [numbers, setNumbers] = useState([]);
    const [displayMode, setDisplayMode] = useState('range'); // 'range' or 'first'

    // Generate natural numbers in a range
    const generateRange = (start, end) => {
        if (start > end) {
            return [];
        }
        const result = [];
        for (let i = start; i <= end; i++) {
            result.push(i);
        }
        return result;
    };

    // Generate first N natural numbers
    const generateFirstN = (n) => {
        if (n <= 0) {
            return [];
        }
        const result = [];
        for (let i = 1; i <= n; i++) {
            result.push(i);
        }
        return result;
    };

    // Handle range generation
    const handleGenerateRange = () => {
        const start = parseInt(startNumber) || 1;
        const end = parseInt(endNumber) || 10;
        const generatedNumbers = generateRange(start, end);
        setNumbers(generatedNumbers);
    };

    // Handle first N numbers generation
    const handleGenerateFirstN = () => {
        const n = parseInt(endNumber) || 10;
        const generatedNumbers = generateFirstN(n);
        setNumbers(generatedNumbers);
    };

    // Auto-generate on component mount
    useEffect(() => {
        handleGenerateRange();
    }, []);

    // Handle input changes
    const handleStartChange = (e) => {
        setStartNumber(e.target.value);
    };

    const handleEndChange = (e) => {
        setEndNumber(e.target.value);
    };

    // Clear numbers
    const handleClear = () => {
        setNumbers([]);
    };

    return React.createElement('div', { className: 'container' },
        // Title
        React.createElement('h1', { className: 'title' }, 'Natural Numbers Generator'),
        
        // Input Section
        React.createElement('div', { className: 'input-section' },
            // Range inputs
            React.createElement('div', { className: 'input-group' },
                React.createElement('label', { htmlFor: 'start' }, 'Start:'),
                React.createElement('input', {
                    type: 'number',
                    id: 'start',
                    value: startNumber,
                    onChange: handleStartChange,
                    min: 1
                }),
                React.createElement('label', { htmlFor: 'end' }, 'End/Count:'),
                React.createElement('input', {
                    type: 'number',
                    id: 'end',
                    value: endNumber,
                    onChange: handleEndChange,
                    min: 1
                })
            ),
            
            // Buttons
            React.createElement('div', { className: 'input-group' },
                React.createElement('button', {
                    className: 'button',
                    onClick: handleGenerateRange
                }, 'Generate'),
                React.createElement('button', {
                    className: 'button',
                    onClick: handleClear
                }, 'Clear')
            )
        ),

        // Numbers Display
        React.createElement('div', { className: 'numbers-display' },
            React.createElement('h3', null, 
                numbers.length > 0 ? `Natural Numbers (${numbers.length} total):` : 'Natural Numbers:'
            ),
            React.createElement('div', { className: 'numbers-grid' },
                numbers.length === 0 
                    ? React.createElement('div', { className: 'no-numbers' }, 
                        'Click a button above to generate natural numbers')
                    : numbers.map((num, index) => 
                        React.createElement('div', {
                            key: index,
                            className: 'number-item'
                        }, num)
                    )
            )
        )
    );
}

// Render the app
document.addEventListener('DOMContentLoaded', function() {
    const root = createRoot(document.getElementById('root'));
    root.render(React.createElement(NaturalNumbersApp));
});