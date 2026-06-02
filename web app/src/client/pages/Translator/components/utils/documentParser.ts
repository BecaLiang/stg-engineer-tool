// Document parsing utilities for better text extraction
// This file provides utilities for extracting text from various document formats

import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure PDF.js to use CDN worker (browser-compatible)
pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

/**
 * Extract text from PDF files using pdfjs-dist with CDN worker.
 */
export const extractTextFromPDF = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    
    const pdf = await pdfjsLib.getDocument({
      data: arrayBuffer,
      useWorkerFetch: false,
      isEvalSupported: false,
      useSystemFonts: true,
      verbosity: pdfjsLib.VerbosityLevel.ERRORS,
    }).promise;
    
    let fullText = '';
    
    for (let i = 1; i <= pdf.numPages; i++) {
      try {
        const page = await pdf.getPage(i);
        const textContent = await page.getTextContent();
        const pageText = textContent.items
          .map((item: any) => {
            if (typeof item === 'object' && item.str) {
              return item.str;
            }
            return '';
          })
          .filter(text => typeof text === 'string' && text.trim().length > 0)
          .join(' ');
        
        if (pageText.trim()) {
          fullText += pageText + '\n\n';
        }
      } catch (pageError) {
        console.warn(`Skipping page ${i} due to error:`, pageError instanceof Error ? pageError.message : pageError);
      }
    }
    
    return fullText.trim() || `No text content found in PDF: ${file.name}. The document might be image-based (requiring OCR) or empty.`;
  } catch (error) {
    let errorMessage = 'Unknown error during PDF processing.';
    if (error instanceof Error) {
      errorMessage = error.message;
    }
    throw new Error(`Failed to extract text from PDF: ${errorMessage}. Please ensure the PDF is not corrupted, password-protected, or in an unsupported format.`);
  }
};

/**
 * Extract text from DOCX files using mammoth.js
 */
export const extractTextFromDOCX = async (file: File): Promise<string> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    
    if (result.messages && result.messages.length > 0) {
      result.messages.forEach(message => console.warn(`DOCX extraction warning (${message.type}): ${message.message}`));
    }
    
    return result.value.trim() || `No text content found in DOCX: ${file.name}`;
  } catch (error) {
    throw new Error(`Failed to extract text from DOCX: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
};

/**
 * Extract text from plain text files
 */
export const extractTextFromTXT = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const text = e.target?.result as string;
      resolve(text);
    };
    
    reader.onerror = () => reject(new Error('Failed to read text file'));
    reader.readAsText(file, 'UTF-8');
  });
};

/**
 * Extract text from RTF files
 * Basic RTF text extraction (removes RTF formatting codes)
 */
export const extractTextFromRTF = async (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const rtfContent = e.target?.result as string;
        
        const textContent = rtfContent
          .replace(/\\[a-z]+\d*\s?/g, '') 
          .replace(/[{}]/g, '')         
          .replace(/\\\\/g, '\\')        
          .replace(/\\'/g, "'")         
          .replace(/\s+/g, ' ')          
          .trim();
        
        resolve(textContent || `No readable text found in RTF: ${file.name}`);
      } catch (error) {
        reject(new Error(`Failed to extract text from RTF: ${error instanceof Error ? error.message : 'Unknown error'}`));
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read RTF file'));
    reader.readAsText(file, 'UTF-8');
  });
};

/**
 * Main document text extraction function
 */
export const extractTextFromDocument = async (file: File): Promise<string> => {
  const fileType = file.type.toLowerCase();
  
  switch (fileType) {
    case 'application/pdf':
      return extractTextFromPDF(file);
    case 'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
      return extractTextFromDOCX(file);
    case 'text/plain':
      return extractTextFromTXT(file);
    case 'text/rtf':
    case 'application/rtf':
      return extractTextFromRTF(file);
    default:
      // Add a check for .doc files by extension as MIME type can be unreliable
      if (file.name.toLowerCase().endsWith('.doc')) {
        throw new Error('DOC files are not directly supported due to complex parsing. Please convert to DOCX or TXT.');
      }
      throw new Error(`Unsupported file type: ${fileType || file.name}. Supported types are PDF, DOCX, TXT, RTF.`);
  }
};

/**
 * Get supported document types for validation
 */
export const getSupportedDocumentTypes = (): string[] => {
  return [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/rtf',
    'application/rtf',
    // Though not directly processed, allow .doc for better error messaging
    'application/msword' 
  ];
};

/**
 * Validate if file type is supported for processing
 */
export const isDocumentTypeSupported = (fileType: string, fileName?: string): boolean => {
  const normalizedFileType = fileType.toLowerCase();
  const supportedTypes = [
    'application/pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'text/plain',
    'text/rtf',
    'application/rtf'
  ];
  if (supportedTypes.includes(normalizedFileType)) {
    return true;
  }
  // Special handling for .doc to provide a specific error later
  if (normalizedFileType === 'application/msword' || (fileName && fileName.toLowerCase().endsWith('.doc'))) {
    return true; // Allow it to pass here, extractTextFromDocument will throw a specific error
  }
  return false;
}; 