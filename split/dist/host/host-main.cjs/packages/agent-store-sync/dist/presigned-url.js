// ../packages/agent-store-sync/dist/presigned-url.js
var PresignedUrlRejectedError = class extends Error {
  constructor(options2) {
    super(options2.message);
    this.name = "PresignedUrlRejectedError";
    this.code = options2.code;
    this.url = options2.url;
  }
};
function defaultPresignedUrlValidator(url3) {
  assertSafeAuthority(url3);
  if (url3.protocol !== "https:") {
    throw new PresignedUrlRejectedError({
      code: "scheme_not_allowed",
      message: `Refused presigned URL with non-https scheme: ${url3.protocol}`,
      url: redactPresignedUrlString(url3)
    });
  }
  const hostname5 = stripIPv6Brackets(url3.hostname);
  if (isLocalOrInternalHost(hostname5)) {
    throw new PresignedUrlRejectedError({
      code: "private_host_not_allowed",
      message: `Refused https presigned URL with private/internal host: ${hostname5}`,
      url: redactPresignedUrlString(url3)
    });
  }
  if (!isAwsS3Hostname(hostname5)) {
    throw new PresignedUrlRejectedError({
      code: "host_not_allowed",
      message: `Refused presigned URL whose host is not an AWS S3 endpoint: ${hostname5}`,
      url: redactPresignedUrlString(url3)
    });
  }
}
function isAwsS3Hostname(hostname5) {
  const lowered = hostname5.toLowerCase();
  if (lowered !== "amazonaws.com" && !lowered.endsWith(".amazonaws.com")) {
    return false;
  }
  const labels = lowered.split(".");
  return labels.some((label) => S3_OBJECT_LABELS.has(label));
}
var S3_OBJECT_LABELS = /* @__PURE__ */ new Set(["s3", "s3-accelerate", "s3-fips"]);
function createHostAllowlistValidator(allowedHosts) {
  const allowed = new Set(allowedHosts.map((host) => host.toLowerCase()));
  return (url3) => {
    defaultPresignedUrlValidator(url3);
    if (!allowed.has(url3.hostname.toLowerCase())) {
      throw new PresignedUrlRejectedError({
        code: "host_not_allowed",
        message: `Refused presigned URL whose host is not in the allowlist: ${url3.hostname}`,
        url: redactPresignedUrlString(url3)
      });
    }
  };
}
var BCS_AGENT_STORE_BUCKET_HOSTS = [
  "agent-stores.s3.us-east-1.amazonaws.com",
  "agent-stores.s3.amazonaws.com"
];
var PLAYGROUND_AGENT_STORE_BUCKET_HOSTS = [
  "agent-stores-928182716709-us-west-2-an.s3.us-west-2.amazonaws.com",
  "agent-stores-928182716709-us-west-2-an.s3.amazonaws.com"
];
function createBcsPresignedUrlValidator() {
  return createHostAllowlistValidator(BCS_AGENT_STORE_BUCKET_HOSTS);
}
function isLocalAgentStoreBackendUrl(backendUrl) {
  const trimmed = backendUrl.trim();
  if (trimmed === "") {
    return false;
  }
  return trimmed.includes("localhost") || trimmed.includes("lclhst.build");
}
function isPlaygroundAgentStoreBackendUrl(backendUrl) {
  try {
    const hostname5 = new URL(backendUrl).hostname.toLowerCase();
    return hostname5 === "playground.cursor.sh" || hostname5.endsWith(".playground.cursor.sh");
  } catch (_a21) {
    return false;
  }
}
function createAgentStorePresignedUrlValidatorForBackend(backendUrl) {
  if (isLocalAgentStoreBackendUrl(backendUrl)) {
    return createLocalDevAgentStorePresignedUrlValidator();
  }
  if (isPlaygroundAgentStoreBackendUrl(backendUrl)) {
    return createHostAllowlistValidator(PLAYGROUND_AGENT_STORE_BUCKET_HOSTS);
  }
  return createBcsPresignedUrlValidator();
}
function createLocalDevAgentStorePresignedUrlValidator() {
  const bcsValidator = createBcsPresignedUrlValidator();
  return (url3) => {
    assertSafeAuthority(url3);
    const hostname5 = stripIPv6Brackets(url3.hostname);
    if (url3.protocol === "http:" && isLoopbackHostName(hostname5)) {
      return;
    }
    bcsValidator(url3);
  };
}
function assertSafeAuthority(url3) {
  if (url3.username !== "" || url3.password !== "") {
    throw new PresignedUrlRejectedError({
      code: "userinfo_not_allowed",
      message: "Refused presigned URL with embedded userinfo",
      url: redactPresignedUrlString(url3)
    });
  }
}
function redactPresignedUrlString(url3) {
  try {
    const parsed = typeof url3 === "string" ? new URL(url3) : url3;
    return `${parsed.protocol}//${parsed.host}${parsed.pathname}`;
  } catch (_a21) {
    return "<unparseable-presigned-url>";
  }
}
function assertPresignedUrlSafe(args) {
  let parsed;
  try {
    parsed = new URL(args.rawUrl);
  } catch (_a21) {
    throw new Error(`Refusing unparseable presigned URL for ${args.relPath}`);
  }
  try {
    args.validatePresignedUrl(parsed);
  } catch (error4) {
    throw new Error(`Refusing presigned URL for ${args.relPath}: ${error4 instanceof Error ? error4.message : String(error4)}`, { cause: error4 instanceof Error ? error4 : void 0 });
  }
}
function isLoopbackHostName(hostname5) {
  const lowered = hostname5.toLowerCase();
  return lowered === "localhost" || lowered === "ip6-localhost" || lowered === "127.0.0.1" || lowered === "::1" || lowered === "0:0:0:0:0:0:0:1";
}
function isLocalOrInternalHost(hostname5) {
  if (hostname5.length === 0) {
    return true;
  }
  if (isLoopbackHostName(hostname5)) {
    return true;
  }
  if (isIPv4Address(hostname5)) {
    return isPrivateOrInternalIPv4(hostname5);
  }
  if (isIPv6Address(hostname5)) {
    return isPrivateOrInternalIPv6(hostname5);
  }
  return false;
}
function stripIPv6Brackets(hostname5) {
  return hostname5.startsWith("[") && hostname5.endsWith("]") ? hostname5.slice(1, -1) : hostname5;
}
function isIPv4Address(hostname5) {
  const parts = hostname5.split(".");
  if (parts.length !== 4) {
    return false;
  }
  return parts.every((part) => {
    if (part.length === 0 || part.length > 3) {
      return false;
    }
    if (!/^\d+$/.test(part)) {
      return false;
    }
    const n = Number(part);
    return Number.isInteger(n) && n >= 0 && n <= 255;
  });
}
function isPrivateOrInternalIPv4(hostname5) {
  const [a, b2] = hostname5.split(".").map(Number);
  if (a === void 0 || b2 === void 0) {
    return true;
  }
  if (a === 0)
    return true;
  if (a === 10)
    return true;
  if (a === 127)
    return true;
  if (a === 169 && b2 === 254)
    return true;
  if (a === 172 && b2 >= 16 && b2 <= 31)
    return true;
  if (a === 192 && b2 === 168)
    return true;
  if (a === 100 && b2 >= 64 && b2 <= 127)
    return true;
  if (a >= 224 && a <= 239)
    return true;
  if (a >= 240)
    return true;
  return false;
}
function isIPv6Address(hostname5) {
  return hostname5.includes(":");
}
function isPrivateOrInternalIPv6(hostname5) {
  const lowered = hostname5.toLowerCase();
  if (lowered === "::" || lowered === "::1") {
    return true;
  }
  const mapped = extractIPv4MappedAddress(lowered);
  if (mapped !== void 0) {
    return isPrivateOrInternalIPv4(mapped);
  }
  if (lowered.startsWith("fc") || lowered.startsWith("fd")) {
    return true;
  }
  if (lowered.startsWith("fe8") || lowered.startsWith("fe9")) {
    return true;
  }
  if (lowered.startsWith("fea") || lowered.startsWith("feb")) {
    return true;
  }
  if (lowered.startsWith("ff")) {
    return true;
  }
  return false;
}
function extractIPv4MappedAddress(hostname5) {
  const dotted = hostname5.match(/^(?:0:0:0:0:0|::):?ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i);
  if (dotted) {
    return dotted[1];
  }
  if (hostname5.startsWith("::ffff:")) {
    const tail = hostname5.slice("::ffff:".length);
    if (isIPv4Address(tail)) {
      return tail;
    }
    const hex3 = tail.match(/^([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i);
    if (hex3) {
      const high = Number.parseInt(hex3[1], 16);
      const low = Number.parseInt(hex3[2], 16);
      if (Number.isFinite(high) && Number.isFinite(low) && high >= 0 && high <= 65535 && low >= 0 && low <= 65535) {
        return `${high >> 8 & 255}.${high & 255}.${low >> 8 & 255}.${low & 255}`;
      }
    }
  }
  return void 0;
}

