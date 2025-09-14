import { MDocument } from "@mastra/rag";
import { loadDataFromFolder } from "./loadData";
import { generateEmbeddings } from "./generateEmbeddings";

const dataFolder = process.env.DATA_FOLDER; 
const documents = await loadDataFromFolder(dataFolder || '');



await generateEmbeddings(documents);


