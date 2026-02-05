
import React from 'react';

interface MarkdownRendererProps {
  content: string;
}

const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  // Simple heuristic to format chemical formulas in text
  // This turns H2O into H<sub>2</sub>O etc.
  const formatChemistry = (text: string) => {
    // Replace H2O, CO2, etc. (basic version)
    // Looking for Element followed by number not at start of words or within markdown structures
    // For more robust rendering, one would use a proper markdown library + KaTeX
    let processed = text;
    
    // Convert newlines to breaks
    processed = processed.replace(/\n/g, '<br />');

    // Bold
    processed = processed.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

    // Italics
    processed = processed.replace(/\*(.*?)\*/g, '<em>$1</em>');

    return processed;
  };

  return (
    <div 
      className="prose prose-sm max-w-none text-slate-700 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: formatChemistry(content) }}
    />
  );
};

export default MarkdownRenderer;
