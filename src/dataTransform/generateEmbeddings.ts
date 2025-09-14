import { MDocument } from "@mastra/rag";
import { mastra } from "../mastra";
import { embedMany } from "ai";
import { openai } from "@ai-sdk/openai";

interface ChunkMetadata {
  text?: string;
  strategy?: string;
  maxSize?: number;
  overlap?: number;
  separators?: string[];
  extract?: {
    title?: boolean;
    summary?: boolean;
    keywords?: boolean;
  };
  metadata?: {
    source?: string;
    type?: string;
    title?: string;
    summary?: string;
    keywords?: string;
  };
}



async function generateEmbeddings(documents: MDocument[]) {
const allChunks: ChunkMetadata[] = [];
for (const doc of documents) {
  const chunks = await doc.chunk({
    strategy: "recursive",
    maxSize: 512,
    overlap: 50,
    separators: ["\n\n", "\n", " "]   
  }) as ChunkMetadata;

 
  allChunks.push(...chunks as ChunkMetadata[]);

  console.log("Number of chunks:", allChunks.length);
}

// Generate embeddings
const { embeddings } = await embedMany({
    model: openai.embedding("text-embedding-3-small"),
    values: allChunks.map((chunk) => chunk.text),
  });
   

  const vectorStore = mastra.getVector("libSqlVector");
   

  await vectorStore.createIndex({
    indexName: "papers",
    dimension: 1536, 
  });
   
  // Store embeddings
  await vectorStore.upsert({
    indexName: "papers",
    vectors: embeddings,
    metadata: allChunks.map((chunk) => ({
      text: chunk.text,
      source: "multi-agent-systems"
    })),
  });

 
}

export { generateEmbeddings };