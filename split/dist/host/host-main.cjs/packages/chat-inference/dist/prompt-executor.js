// ../packages/chat-inference/dist/prompt-executor.js
function createStringResult(content, isError = false) {
  return {
    content: [{ type: "text", text: content }],
    isError
  };
}
function createImageResult(imageData, mimeType, textContent, isError = false) {
  const content = [];
  if (textContent) {
    content.push({ type: "text", text: textContent });
  }
  content.push({ type: "image", data: imageData, mimeType });
  return {
    content,
    isError
  };
}
var OutputTokensLimitExceededError, InputTokenLimitError, ProactiveSummarizationThresholdError;
var init_prompt_executor = __esm({
  "../packages/chat-inference/dist/prompt-executor.js"() {
    "use strict";
    OutputTokensLimitExceededError = class extends Error {
      constructor(message = "Provider exceeded max output tokens") {
        super(message);
        this.name = "OutputTokensLimitExceededError";
      }
    };
    InputTokenLimitError = class extends Error {
      constructor(message = "Input token limit exceeded") {
        super(message);
        this.name = "InputTokenLimitError";
      }
    };
    ProactiveSummarizationThresholdError = class extends Error {
      constructor(message = "Configured summarization threshold reached") {
        super(message);
        this.name = "ProactiveSummarizationThresholdError";
      }
    };
  }
});

