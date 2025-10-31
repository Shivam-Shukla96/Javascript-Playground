/**
 * JavaScript Playground Implementation
 * This code creates an interactive JavaScript playground with console output capture
 * and support for async/await operations.
 */

document.addEventListener('DOMContentLoaded', () => {
    // Constants for localStorage
    const STORAGE_KEY = 'js-playground-code';
    const AUTO_SAVE_DELAY = 3000; // 3 seconds delay for auto-save

    // Get DOM elements
    const codeEditor = document.getElementById('code-editor');
    const runButton = document.getElementById('run-button');
    const output = document.getElementById('output');
    let stopCapture = null;
    let autoSaveTimeout = null;

    // Load saved code from localStorage
    const savedCode = localStorage.getItem(STORAGE_KEY);
    if (savedCode) {
        codeEditor.value = savedCode;
    }

    /**
     * Save code to localStorage with debouncing
     * @param {string} code - The code to save
     */
    function saveToLocalStorage(code) {
        clearTimeout(autoSaveTimeout);
        autoSaveTimeout = setTimeout(() => {
            localStorage.setItem(STORAGE_KEY, code);
        }, AUTO_SAVE_DELAY);
    }

    // Add auto-save functionality
    codeEditor.addEventListener('input', () => {
        saveToLocalStorage(codeEditor.value);
    });

    /**
     * Clears the output display area
     */
    function clearOutput() {
        output.innerHTML = '';
    }

    /**
     * Sets up console output capture
     * Intercepts console.log, console.error, and console.warn calls
     * and displays them in the output area
     */
    function startConsoleCapture() {
        // Store original console methods
        const originalLog = console.log.bind(console);
        const originalError = console.error.bind(console);
        const originalWarn = console.warn.bind(console);

        /**
         * Formats various types of arguments for display
         * Handles strings, errors, objects, and other types
         */
        function formatArgs(args) {
            return args
                .map(arg => {
                    try {
                        if (typeof arg === 'string') return arg;
                        if (arg instanceof Error) return arg.stack || arg.message;
                        return JSON.stringify(arg, null, 2);
                    } catch {
                        return String(arg);
                    }
                })
                .join(' ');
        }

        /**
         * Adds a new line to the output display
         * @param {string} text - The text to display
         * @param {string} type - The type of output (log, error, or warn)
         */
        function appendToResults(text, type = 'log') {
            const el = document.createElement('pre');
            el.className = `console-${type}`;
            el.textContent = text;
            output.appendChild(el);
        }

        // Override console methods to capture output
        console.log = (...args) => {
            originalLog(...args);
            appendToResults(formatArgs(args), 'log');
        };

        console.error = (...args) => {
            originalError(...args);
            appendToResults(formatArgs(args), 'error');
        };

        console.warn = (...args) => {
            originalWarn(...args);
            appendToResults(formatArgs(args), 'warn');
        };

        // Return function to restore original console methods
        return function stopConsoleCapture() {
            console.log = originalLog;
            console.error = originalError;
            console.warn = originalWarn;
        };
    }

    /**
     * Executes the code from the editor
     * Handles both synchronous and asynchronous code
     */
    async function executeCode() {
        // Clear previous output
        clearOutput();

        // Start capturing console output
        if (stopCapture) {
            stopCapture();
        }
        stopCapture = startConsoleCapture();

        try {
            // Get the code from the editor
            const code = codeEditor.value;

            // Wrap the code in an async function to support await
            const wrappedCode = `
                (async function() {
                    try {
                        ${code}
                    } catch(err) {
                        console.error(err);
                    }
                })()
            `;

            // Execute the code and handle promises
            const result = await eval(wrappedCode);

            // If the code returns a value, display it
            if (result !== undefined) {
                console.log(result);
            }
        } catch (error) {
            // Handle any errors that occur during execution
            console.error(error);
        }
        // Note: We don't stop capture here to allow async operations to complete
    }

    // Add event listeners
    runButton.addEventListener('click', executeCode);

    // Allow Ctrl+Enter to run the code
    codeEditor.addEventListener('keydown', (event) => {
        if (event.ctrlKey && event.key === 'Enter') {
            executeCode();
            event.preventDefault();
        }
    });
});




