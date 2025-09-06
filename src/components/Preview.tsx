import { useEffect, useRef } from 'react';
import { transform } from '@babel/standalone';
import * as React from 'react';
import * as ReactDOM from 'react-dom/client';

interface PreviewProps {
  code: string;
  onElementSelect: (element: HTMLElement | null) => void;
}

const Preview = ({ code, onElementSelect }: PreviewProps) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!code || !containerRef.current) return;

    try {
      const transformedCode = transform(code, {
        presets: ['react'],
      }).code;

      const Component = new Function('React', `
        ${transformedCode};
        return React.createElement(Component);
      `)(React);

      // Clear previous content
      if (containerRef.current) {
        while (containerRef.current.firstChild) {
          containerRef.current.removeChild(containerRef.current.firstChild);
        }
        // Create root and render
        const root = ReactDOM.createRoot(containerRef.current);
        root.render(Component);
      }
    } catch (error) {
      console.error('Failed to compile component:', error);
    }
  }, [code]);

  return (
    <div 
      ref={containerRef}
      onClick={(e) => {
        e.preventDefault();
        onElementSelect(e.target as HTMLElement);
      }}
      className="preview-container"
    />
  );
};

export default Preview;
