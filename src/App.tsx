import { useState } from 'react';
import CodeEditor from './components/CodeEditor';
import Preview from './components/Preview';
import PropertiesPanel from './components/PropertiesPanel';
import './App.css';

function App() {
  const [code, setCode] = useState(`function Component() {
    return (
      <div style={{padding: '20px'}}>
        <h1>Hello World</h1>
        <p>Click any element to edit its properties</p>
        <button style={{padding: '8px', background: '#007bff', color: 'white', border: 'none'}}>
          Example Button
        </button>
      </div>
    );
  }`);
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null);

  const handlePropertyChange = (changes: Record<string, any>) => {
    if (!selectedElement) return;
    
    // Handle text content separately
    if ('_textContent' in changes) {
      const textContent = changes._textContent;
      delete changes._textContent;
      
      // Update the code to reflect text changes
      const elementTagName = selectedElement.tagName.toLowerCase();
      const oldText = selectedElement.textContent?.trim();
      
      // Create a regex pattern that matches the element in the code
      const pattern = new RegExp(`(<${elementTagName}[^>]*?>)[\\s\\S]*?(</\\s*${elementTagName}>)`, 'g');
      
      const updatedCode = code.replace(pattern, (match, openTag, closeTag) => {
        return `${openTag}${textContent}${closeTag}`;
      });
      
      setCode(updatedCode);
      return;
    }
    
    // Update the DOM element styles
    Object.entries(changes).forEach(([prop, value]) => {
      (selectedElement as HTMLElement).style[prop as any] = value;
    });

    // Update the code to reflect the style changes
    const elementTagName = selectedElement.tagName.toLowerCase();
    const elementText = selectedElement.textContent?.trim();
    
    // Create a regex pattern that matches the element in the code
    const pattern = new RegExp(`<${elementTagName}[^>]*?>${elementText ? `[\\s\\S]*?${elementText}[\\s\\S]*?` : ''}[^>]*?</${elementTagName}>`, 'g');
    
    const updatedCode = code.replace(pattern, (match) => {
      // Parse existing style
      const styleMatch = match.match(/style=\{{([^}]+)}\}/);
      let styles = {};
      
      if (styleMatch) {
        try {
          // Convert the style string to an object
          styles = eval(`({${styleMatch[1]}})`);
        } catch (e) {
          console.error('Error parsing styles:', e);
        }
      }
      
      // Update with new styles
      styles = { ...styles, ...changes };
      
      // Convert styles object to string
      const styleString = Object.entries(styles)
        .map(([key, value]) => {
          // Convert camelCase to kebab-case for style properties
          const cssKey = key.replace(/[A-Z]/g, m => `-${m.toLowerCase()}`);
          return `${key}: '${value}'`;
        })
        .join(', ');
      
      // Replace or add style attribute
      if (styleMatch) {
        return match.replace(/style=\{{[^}]+}\}/, `style={{${styleString}}}`);
      } else {
        return match.replace(/>/, ` style={{${styleString}}}>`);
      }
    });
    
    setCode(updatedCode);
  };

  return (
    <div className="app">
      <div className="code-panel">
        <CodeEditor code={code} onChange={setCode} />
      </div>
      <div className="preview-panel">
        <Preview code={code} onElementSelect={setSelectedElement} />
      </div>
      <div className="properties-panel">
        <PropertiesPanel 
          element={selectedElement} 
          onPropertyChange={handlePropertyChange} 
        />
      </div>
    </div>
  );
}

export default App;
