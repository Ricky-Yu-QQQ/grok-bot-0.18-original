// ../packages/git-core/dist/redaction.js
var HTTP_URL_PATTERN = /https?:\/\/\S+/gi;
var TRAILING_URL_WRAPPER = /[)"'<>,.;:\]}]$/;
function splitTrailingUrlWrappers(candidate) {
  let urlEnd = candidate.length;
  while (urlEnd > 0 && TRAILING_URL_WRAPPER.test(candidate.slice(urlEnd - 1, urlEnd))) {
    urlEnd -= 1;
  }
  return {
    url: candidate.slice(0, urlEnd),
    wrappers: candidate.slice(urlEnd)
  };
}
function redactHttpUrlCandidate(candidate) {
  const { url: url3, wrappers } = splitTrailingUrlWrappers(candidate);
  const sensitiveSuffixStart = url3.search(/[?#]/);
  const urlWithoutSensitiveSuffix = sensitiveSuffixStart === -1 ? url3 : url3.slice(0, sensitiveSuffixStart);
  const authorityStart = urlWithoutSensitiveSuffix.indexOf("//") + 2;
  const authorityDelimiter = urlWithoutSensitiveSuffix.slice(authorityStart).search(/[/?#]/);
  const authorityEnd = authorityDelimiter === -1 ? urlWithoutSensitiveSuffix.length : authorityStart + authorityDelimiter;
  const userinfoEnd = urlWithoutSensitiveSuffix.lastIndexOf("@", authorityEnd - 1);
  if (userinfoEnd < authorityStart) {
    return urlWithoutSensitiveSuffix + wrappers;
  }
  return urlWithoutSensitiveSuffix.slice(0, authorityStart) + urlWithoutSensitiveSuffix.slice(userinfoEnd + 1) + wrappers;
}
function redactHttpUrlUserinfo(value) {
  return value.replace(HTTP_URL_PATTERN, redactHttpUrlCandidate);
}

