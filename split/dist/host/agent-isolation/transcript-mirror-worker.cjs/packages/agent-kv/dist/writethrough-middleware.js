// ../packages/agent-kv/dist/writethrough-middleware.js
var logger4 = createLogger("@anysphere/agent-kv");
var writethroughGetBlobLatency = createHistogram("agent_kv.writethrough.get_blob.duration_ms", {
  description: "Duration of WritethroughBlobStore getBlob operations in milliseconds"
});
var writethroughSetBlobLatency = createHistogram("agent_kv.writethrough.set_blob.duration_ms", {
  description: "Duration of WritethroughBlobStore setBlob operations in milliseconds"
});
var writethroughFlushLatency = createHistogram("agent_kv.writethrough.flush.duration_ms", {
  description: "Duration of WritethroughBlobStore flush operations in milliseconds"
});

