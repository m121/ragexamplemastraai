import { MDocument } from "@mastra/rag";
import { readFile,readdir } from "fs/promises";
import { extname, join } from "path";
import mammoth from "mammoth";
import { normalizeTextByFormat } from "./textNormalizer";
import {pdfToText} from 'pdf-ts';


async function loadDataFromFolder(folderPath: string) {
    const documents: MDocument[] = [];
    
    try {
      const files = await readdir(folderPath, { recursive: true });
      
      for (const file of files) {
        if (typeof file === 'string') {
          const filePath = join(folderPath, file);
          const ext = extname(filePath).toLowerCase();
          
          // Enhanced file type support
          if (['.txt', '.md', '.json', '.csv', '.pdf', '.docx', '.doc'].includes(ext)) {
          
           
           
            let content: string;
            if (ext === '.docx') {
              content = await extractTextFromDOCX(filePath);
            } else if (ext === '.pdf') {
              content = await extractTextFromPDF(filePath);
            } else {
              content = await readFile(filePath, 'utf-8');
            }

          
            const normalizedContent = normalizeTextByFormat(content, ext);
            
            const doc = MDocument.fromText(normalizedContent, { 
              metadata: { 
                source: filePath, 
                type: ext.slice(1),
                originalFormat: ext.slice(1)
              }
            });
            documents.push(doc);
          }
        }
      }
      
      return documents;
    } catch (error) {
      console.error('Error loading folder:', error);
      return [];
    }
  }
  

  async function extractTextFromDOCX(filePath: string): Promise<string> {
    try {
      const buffer = await readFile(filePath);
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    } catch (error) {
      console.error(`Error extracting text from DOCX ${filePath}:`, error);
      throw new Error(`DOCX parsing failed: ${error.message}`);
    }
  }

  async function extractTextFromPDF(filePath: string): Promise<string> {
    try {
      const buffer = await readFile(filePath);     
      const data = await pdfToText(buffer);
      console.log(data);
      return data;
    } catch (error) {
      console.error(`Error extracting text from PDF ${filePath}:`, error);
      throw new Error(`PDF parsing failed: ${error.message}`);
    }
  }

  export { loadDataFromFolder };