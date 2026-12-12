export class MockIntegrationAdapter {
  constructor(channel) {
    this.channel = channel;
    this.mode = "mock";
  }

  async enqueue(payload) {
    return {
      ok: true,
      mode: this.mode,
      channel: this.channel,
      message: `${this.channel} queued in mock mode. Configure a real provider before sending live messages.`,
      payload
    };
  }
}

export const integrations = {
  email: new MockIntegrationAdapter("email"),
  whatsapp: new MockIntegrationAdapter("whatsapp"),
  voice: new MockIntegrationAdapter("ai-voice"),
  social: new MockIntegrationAdapter("social"),
  ads: new MockIntegrationAdapter("ads"),
  rag: new MockIntegrationAdapter("rag-knowledge-base")
};
