export function normalizeTextByFormat(text: string, fileExtension: string): string {
    const ext = fileExtension.toLowerCase();
    
    let normalizedText: string;
    
    switch (ext) {
      case '.pdf':
        normalizedText = normalizePDFText(text);
        break;
      case '.docx':
        normalizedText = normalizeDOCXText(text);
        break;
      case '.csv':
        normalizedText = normalizeCSVText(text);
        break;
      case '.txt':
        normalizedText = normalizeTXTText(text);
        break;
      default:
        normalizedText = normalizeGenericText(text);
    }
    
    // Apply lowercase conversion to all formats
    return normalizedText.toLowerCase();
  }
  
  function normalizePDFText(text: string): string {
    return text
    // Remove page headers/footers
      .replace(/^\d+\s*$/gm, '') // Page numbers
      .replace(/^Page \d+ of \d+$/gm, '') // Page info
      .replace(/^Confidential|Internal Use Only.*$/gm, '') 
       // Remove column breaks
      .replace(/\n{2,}/g, '\n\n')
      // Fix OCR artifacts
      .replace(/[^\w\s\.\,\;\:\!\?\-\(\)]/g, '')
      .trim();
  }
  
  function normalizeDOCXText(text: string): string {
    return text
    // Remove table artifacts
      .replace(/\t+/g, ' ')
       // Clean bullet points
      .replace(/^[\s•\-\*]+\s*/gm, '')
      // Remove comments/track changes
      .replace(/\[.*?\]/g, '')
      // Normalize spacing
      .replace(/\s+/g, ' ')
      .trim();
  }
  
  function normalizeCSVText(text: string): string {
    return text
      .replace(/[""]/g, '')
      .replace(/,/g, ' ')
      .replace(/^\s*$/gm, '')
      .replace(/^[^,\n]+$/gm, '')
      .trim();
  }
  
  function normalizeTXTText(text: string): string {
    return text
      .replace(/[^\x00-\x7F]/g, '')
      .replace(/\r\n/g, '\n')
      .replace(/\r/g, '\n')
      .trim();
  }
  
  function normalizeGenericText(text: string): string {
    return text
      .replace(/\s+/g, ' ')
      .replace(/[^\w\s\.\,\;\:\!\?\-\(\)]/g, '')
      .trim();
  }