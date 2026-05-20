import { DesignTheme, Block } from "./store";

export function serializeThemeToCode(theme: DesignTheme): string {
  const cssVariables = `
  --background: ${theme.colors.background};
  --foreground: ${theme.colors.foreground};
  --primary: ${theme.colors.primary};
  --accent: ${theme.colors.accent};
  --surface: ${theme.colors.surface};
  --border: ${theme.colors.border};
  --radius: ${theme.aesthetics.radius};
  `.trim();

  // If using the new block composition system
  if (theme.layout.template === "custom" && theme.pages) {
    const pageKeys = Object.keys(theme.pages);
    
    let code = `import React, { useState } from 'react';\nimport { motion } from 'framer-motion';\n\n// Design Tokens\n/*\n:root {\n${cssVariables}\n}\n*/\n\n`;
    
    // Generate page components
    for (const [pageName, blocks] of Object.entries(theme.pages)) {
      const CapitalizedName = pageName.charAt(0).toUpperCase() + pageName.slice(1);
      code += `export function ${CapitalizedName}Page({ navigate }) {\n  return (\n    <div className="page-wrapper">\n`;
      
      blocks.forEach(block => {
        code += `      {/* ${block.type} Block */}\n`;
        code += `      <${block.type} content={${JSON.stringify(block.content, null, 8).replace(/\n/g, '\n      ')}} />\n\n`;
      });
      
      code += `    </div>\n  );\n}\n\n`;
    }

    // Generate App wrapper for routing
    code += `export default function App() {\n  const [route, setRoute] = useState('${pageKeys[0] || 'home'}');\n\n  return (\n    <div style={{ backgroundColor: 'var(--background)', color: 'var(--foreground)', minHeight: '100vh', fontFamily: '"${theme.typography.bodyFont}", sans-serif' }}>\n`;
    
    pageKeys.forEach((key, index) => {
      const CapitalizedName = key.charAt(0).toUpperCase() + key.slice(1);
      code += `      {route === '${key}' && <${CapitalizedName}Page navigate={setRoute} />}\n`;
    });
    
    code += `    </div>\n  );\n}\n`;

    return code;
  }

  // Fallback for legacy templates
  return `
import React from 'react';

// Design System Tokens for: ${theme.name}
/*
:root {
${cssVariables}
}
*/

export default function GeneratedTheme() {
  return (
    <div style={{
      '--background': '${theme.colors.background}',
      '--foreground': '${theme.colors.foreground}',
      '--primary': '${theme.colors.primary}',
      '--accent': '${theme.colors.accent}',
      '--surface': '${theme.colors.surface}',
      '--border': '${theme.colors.border}',
      '--radius': '${theme.aesthetics.radius}',
      backgroundColor: 'var(--background)',
      color: 'var(--foreground)',
      fontFamily: '"${theme.typography.bodyFont}", sans-serif',
      minHeight: '100vh',
    } as React.CSSProperties}>
      <header style={{ padding: '4rem 2rem', borderBottom: '1px solid var(--border)', textAlign: 'center' }}>
        <h1 style={{ fontFamily: '"${theme.typography.headingFont}", serif' }}>${theme.content.hero.headline}</h1>
      </header>
    </div>
  );
}
  `.trim();
}
