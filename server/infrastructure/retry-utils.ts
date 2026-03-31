import { logger } from "../infrastructure/logger";

export async function executeWithRetry(
  fn: () => Promise<any>,
  maxRetries = 3,
  label = 'operation'
) {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === maxRetries - 1) throw err;
      
      const delay = Math.pow(2, attempt) * 1000;  // 1s, 2s, 4s
      logger.warn(`[${label}] Retry ${attempt + 1}/${maxRetries} after ${delay}ms`);
      
      await new Promise(r => setTimeout(r, delay));
    }
  }
}
