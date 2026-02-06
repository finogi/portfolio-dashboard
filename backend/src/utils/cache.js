let cache = {
  data: null,
  lastUpdated: 0
};

const CACHE_DURATION = 15 * 1000; 

function isCacheValid() {
  return Date.now() - cache.lastUpdated < CACHE_DURATION;
}

function getCache() {
  return cache.data;
}

function setCache(data) {
  cache.data = data;
  cache.lastUpdated = Date.now();
}

module.exports = {
  isCacheValid,
  getCache,
  setCache
};
