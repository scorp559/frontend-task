# React Component Visual Editor

A real-time React component editor with live preview and visual property editing capabilities. This tool allows developers to write React components and see immediate updates while also providing a visual interface for editing component styles.

## Features

- **Live Code Editor**: Powered by Monaco Editor (VS Code's editor)
  - Syntax highlighting for TypeScript/React
  - Real-time code compilation and preview
  - Error feedback

- **Interactive Preview**:
  - Real-time preview of your React component
  - Click-to-select elements for editing
  - Instant visual feedback

- **Properties Panel**:
  - Visual style editing interface
  - Common properties like width, padding, colors
  - Real-time updates to both preview and code
  - Support for various CSS units (px, em, rem, %, etc.)

## Getting Started

### Prerequisites

- Node.js (Latest LTS version recommended)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd frontend-task
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will open in your default browser at `http://localhost:3000`.

## Requirements

1. **Supported Properties**:
   - **Layout Properties**:
     - Width (accepts px, %, em, rem, vh, vw)
     - Padding (accepts px, %, em, rem)
   - **Style Properties**:
     - Text Color
     - Background Color

Note: The editor focuses on these core properties to provide a streamlined editing experience. Additional properties can be added directly in the code editor.

## Usage

1. **Writing Code**:
   - Use the left panel to write your React component code
   - The code will be automatically compiled and previewed

2. **Previewing**:
   - The middle panel shows the live preview of your component
   - Click on any element to select it for editing

3. **Editing Properties**:
   - Once an element is selected, use the right panel to modify its properties
   - Changes are reflected immediately in both the preview and code

## Project Structure

```
src/
├── App.tsx              # Main application component
├── App.css             # Main styles
├── components/
│   ├── CodeEditor.tsx   # Monaco editor component
│   ├── Preview.tsx      # Live preview component
│   └── PropertiesPanel.tsx # Properties editing panel
```

## Technologies Used

- React
- TypeScript
- Monaco Editor (@monaco-editor/react)
- Babel (@babel/standalone)
- CSS

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Monaco Editor for the powerful code editing capabilities
- React team for the fantastic library
- Babel team for real-time JSX compilation capabilities
