
import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore, LibSQLVector } from '@mastra/libsql';
import { researchAgent } from './agents/researchAgent';


const libSqlVector = new LibSQLVector({
  connectionUrl: process.env.VECTOR_DB || '',
});
  
export const mastra = new Mastra({
  agents: { researchAgent },
  vectors: { libSqlVector },
  
});