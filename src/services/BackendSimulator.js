// Simulasi Backend dengan Worker Pool
class BackendSimulator {
  constructor() {
    this.workers = 5;
    this.cache = new Map();
    this.requestQueue = [];
    this.stats = {
      totalRequests: 0,
      cachedResponses: 0,
      queuedRequests: 0,
      processedRequests: 0,
      rejectedRequests: 0,
    };
    this.rateLimitMap = new Map();
  }

  checkRateLimit(clientId) {
    const now = Date.now();
    const limit = 10; // 10 requests per 10 seconds
    const window = 10000;

    if (!this.rateLimitMap.has(clientId)) {
      this.rateLimitMap.set(clientId, []);
    }

    const requests = this.rateLimitMap.get(clientId).filter(time => now - time < window);
    
    if (requests.length >= limit) {
      return false;
    }

    requests.push(now);
    this.rateLimitMap.set(clientId, requests);
    return true;
  }

  async processRequest(requestId, clientId) {
    this.stats.totalRequests++;

    // Rate limiting check
    if (!this.checkRateLimit(clientId)) {
      this.stats.rejectedRequests++;
      throw new Error('Rate limit exceeded. Please try again later.');
    }

    // Check cache
    if (this.cache.has(requestId)) {
      this.stats.cachedResponses++;
      return this.cache.get(requestId);
    }

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, Math.random() * 500 + 200));

    const response = {
      id: requestId,
      timestamp: new Date().toISOString(),
      worker: Math.floor(Math.random() * this.workers) + 1,
      data: 'Processed successfully'
    };

    // Store in cache
    this.cache.set(requestId, response);
    this.stats.processedRequests++;

    // Clear old cache entries
    if (this.cache.size > 100) {
      const firstKey = this.cache.keys().next().value;
      this.cache.delete(firstKey);
    }

    return response;
  }

  getStats() {
    return { 
      ...this.stats, 
      cacheSize: this.cache.size, 
      workers: this.workers 
    };
  }

  scaleWorkers(count) {
    this.workers = Math.max(1, Math.min(count, 20));
  }

  resetStats() {
    this.stats = {
      totalRequests: 0,
      cachedResponses: 0,
      queuedRequests: 0,
      processedRequests: 0,
      rejectedRequests: 0,
    };
    this.cache.clear();
    this.rateLimitMap.clear();
  }
}

export default BackendSimulator;