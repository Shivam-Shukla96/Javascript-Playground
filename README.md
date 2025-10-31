# JavaScript Playground

A simple, yet powerful JavaScript code playground that allows you to write, test, and experiment with JavaScript code in real-time.

## Features

### Version 1.0 (Initial Release)
- Interactive code editor with monospace font
- Real-time code execution
- Console output capture (log, warn, error)
- Error handling and display
- Keyboard shortcut support (Ctrl+Enter to run)
- Side-by-side layout (editor and output)

### Version 1.1 (Current)
- Support for async/await operations
- Proper handling of Promise-based code
- Enhanced error handling for asynchronous operations
- Improved code organization with comprehensive comments
- Result value display for code execution

### Version 1.2 (Current)
- Code persistence using localStorage
- Auto-save functionality (saves code every 1 second after changes)
- Automatic code recovery after page refresh
- Debounced saving to improve performance

## Upcoming Features (Planned)
- Multiple code snippet storage
- Export/Import functionality
- Theme switching (light/dark mode)
- Code formatting
- Syntax highlighting

## Usage

1. Open `index.html` in your web browser
2. Write your JavaScript code in the editor
3. Click "Run" or press Ctrl+Enter to execute the code
4. See the output in the right panel

### Example Code

```javascript
// Simple synchronous code
console.log('Hello World!');

// Async/await example
async function fetchData() {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    console.log(data);
}
```

## Project Structure

- `index.html` - Main HTML file with UI layout
- `app.js` - Core JavaScript functionality
- `README.md` - Project documentation

## Updates Log

### October 30, 2025
- Added support for async/await operations
- Implemented side-by-side layout
- Created initial documentation
- Added code persistence feature (in progress)