// ../packages/agent-store-sync/dist/bcs-client.js
var AgentStoreUnauthorizedError = class extends Error {
  constructor(message = "Agent store token is unauthorized") {
    super(message);
    this.name = "AgentStoreUnauthorizedError";
  }
};
var AgentStoreDirectoryListingError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "AgentStoreDirectoryListingError";
  }
};
var AgentStoreProtocolError = class extends Error {
  constructor(message) {
    super(message);
    this.name = "AgentStoreProtocolError";
  }
};

