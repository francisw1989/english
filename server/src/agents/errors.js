class AgentError extends Error {
  constructor(message, status = 500, code = 'AGENT_ERROR') {
    super(message);
    this.name = 'AgentError';
    this.status = status;
    this.code = code;
  }
}

module.exports = { AgentError };
