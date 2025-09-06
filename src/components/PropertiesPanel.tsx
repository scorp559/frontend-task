interface PropertiesPanelProps {
  element: HTMLElement | null;
  onPropertyChange: (changes: Record<string, any>) => void;
}

const PropertiesPanel = ({ element, onPropertyChange }: PropertiesPanelProps) => {
  if (!element) {
    return <div>Select an element to edit its properties</div>;
  }

  const computedStyle = window.getComputedStyle(element);
  
  // Extract actual style from inline style attribute
  const currentStyles = element.getAttribute('style')?.split(';')
    .reduce((acc, style) => {
      const [key, value] = style.split(':').map(s => s.trim());
      if (key && value) {
        // Convert kebab-case to camelCase
        const camelKey = key.replace(/-([a-z])/g, g => g[1].toUpperCase());
        acc[camelKey] = value;
      }
      return acc;
    }, {} as Record<string, string>) || {};

  // Function to get current value, falling back to computed style
  const getCurrentValue = (styleProp: string) => {
    return currentStyles[styleProp] || computedStyle.getPropertyValue(styleProp);
  };

  // Function to convert color to hex
  const rgbToHex = (rgb: string) => {
    // Check if it's already a hex color
    if (rgb.startsWith('#')) return rgb;
    
    // Extract RGB values
    const rgbMatch = rgb.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (!rgbMatch) return '#000000';
    
    const r = parseInt(rgbMatch[1]);
    const g = parseInt(rgbMatch[2]);
    const b = parseInt(rgbMatch[3]);
    
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  };

  // Get current font weight
  const isBold = getCurrentValue('fontWeight') === 'bold' || parseInt(getCurrentValue('fontWeight')) >= 700;

  return (
    <div>
      <h3>Selected: {element.tagName.toLowerCase()}</h3>
      <div className="property-group">
        <h4>Content</h4>
        <label>
          Text:
          <input
            type="text"
            value={element.textContent || ''}
            onChange={(e) => {
              element.textContent = e.target.value;
              // Trigger a change event to update the code
              onPropertyChange({ _textContent: e.target.value });
            }}
          />
        </label>
        <label>
          Bold:
          <input
            type="checkbox"
            checked={isBold}
            onChange={(e) => {
              onPropertyChange({ fontWeight: e.target.checked ? 'bold' : 'normal' });
            }}
          />
        </label>
      </div>
      <div className="property-group">
        <h4>Layout</h4>
        <label>
          Width:
          <input
            type="text"
            value={getCurrentValue('width')}
            onChange={(e) => {
              const value = e.target.value;
              if (value.match(/^[0-9]*(\.[0-9]*)?(%|px|em|rem|vh|vw)?$/)) {
                onPropertyChange({ width: value });
              }
            }}
          />
        </label>
        <label>
          Padding:
          <input
            type="text"
            value={getCurrentValue('padding')}
            onChange={(e) => {
              const value = e.target.value;
              if (value.match(/^[0-9]*(\.[0-9]*)?(%|px|em|rem|vh|vw)?$/)) {
                onPropertyChange({ padding: value });
              }
            }}
          />
        </label>
      </div>
      <div className="property-group">
        <h4>Style</h4>
        <label>
          Color:
          <input
            type="color"
            value={rgbToHex(getCurrentValue('color'))}
            onChange={(e) => onPropertyChange({ color: e.target.value })}
          />
        </label>
        <label>
          Background:
          <input
            type="color"
            value={rgbToHex(getCurrentValue('backgroundColor'))}
            onChange={(e) => onPropertyChange({ backgroundColor: e.target.value })}
          />
        </label>
      </div>
    </div>
  );
};

export default PropertiesPanel;
