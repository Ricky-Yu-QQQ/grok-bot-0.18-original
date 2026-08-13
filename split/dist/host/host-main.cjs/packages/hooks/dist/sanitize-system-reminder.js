// ../packages/hooks/dist/sanitize-system-reminder.js
function sanitizeSystemReminderContent(content) {
  return content.replace(SYSTEM_REMINDER_TAG_PATTERN, (_match, slash) => `<${slash}system_reminder_>`);
}
var SYSTEM_REMINDER_TAG_PATTERN;
var init_sanitize_system_reminder = __esm({
  "../packages/hooks/dist/sanitize-system-reminder.js"() {
    "use strict";
    SYSTEM_REMINDER_TAG_PATTERN = /<(\/?)system_reminder>/gi;
  }
});

