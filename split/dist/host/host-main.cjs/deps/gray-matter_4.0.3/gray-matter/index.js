// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/index.js
var require_gray_matter = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/gray-matter@4.0.3/node_modules/gray-matter/index.js"(exports2, module2) {
    "use strict";
    var fs31 = require("fs");
    var sections = require_section_matter();
    var defaults2 = require_defaults();
    var stringify = require_stringify();
    var excerpt = require_excerpt();
    var engines2 = require_engines();
    var toFile = require_to_file();
    var parse11 = require_parse3();
    var utils2 = require_utils3();
    function matter2(input, options2) {
      if (input === "") {
        return { data: {}, content: input, excerpt: "", orig: input };
      }
      let file2 = toFile(input);
      const cached3 = matter2.cache[file2.content];
      if (!options2) {
        if (cached3) {
          file2 = Object.assign({}, cached3);
          file2.orig = cached3.orig;
          return file2;
        }
        matter2.cache[file2.content] = file2;
      }
      return parseMatter(file2, options2);
    }
    function parseMatter(file2, options2) {
      const opts = defaults2(options2);
      const open9 = opts.delimiters[0];
      const close = "\n" + opts.delimiters[1];
      let str3 = file2.content;
      if (opts.language) {
        file2.language = opts.language;
      }
      const openLen = open9.length;
      if (!utils2.startsWith(str3, open9, openLen)) {
        excerpt(file2, opts);
        return file2;
      }
      if (str3.charAt(openLen) === open9.slice(-1)) {
        return file2;
      }
      str3 = str3.slice(openLen);
      const len = str3.length;
      const language = matter2.language(str3, opts);
      if (language.name) {
        file2.language = language.name;
        str3 = str3.slice(language.raw.length);
      }
      let closeIndex = str3.indexOf(close);
      if (closeIndex === -1) {
        closeIndex = len;
      }
      file2.matter = str3.slice(0, closeIndex);
      const block = file2.matter.replace(/^\s*#[^\n]+/gm, "").trim();
      if (block === "") {
        file2.isEmpty = true;
        file2.empty = file2.content;
        file2.data = {};
      } else {
        file2.data = parse11(file2.language, file2.matter, opts);
      }
      if (closeIndex === len) {
        file2.content = "";
      } else {
        file2.content = str3.slice(closeIndex + close.length);
        if (file2.content[0] === "\r") {
          file2.content = file2.content.slice(1);
        }
        if (file2.content[0] === "\n") {
          file2.content = file2.content.slice(1);
        }
      }
      excerpt(file2, opts);
      if (opts.sections === true || typeof opts.section === "function") {
        sections(file2, opts.section);
      }
      return file2;
    }
    matter2.engines = engines2;
    matter2.stringify = function(file2, data, options2) {
      if (typeof file2 === "string") file2 = matter2(file2, options2);
      return stringify(file2, data, options2);
    };
    matter2.read = function(filepath, options2) {
      const str3 = fs31.readFileSync(filepath, "utf8");
      const file2 = matter2(str3, options2);
      file2.path = filepath;
      return file2;
    };
    matter2.test = function(str3, options2) {
      return utils2.startsWith(str3, defaults2(options2).delimiters[0]);
    };
    matter2.language = function(str3, options2) {
      const opts = defaults2(options2);
      const open9 = opts.delimiters[0];
      if (matter2.test(str3)) {
        str3 = str3.slice(open9.length);
      }
      const language = str3.slice(0, str3.search(/\r?\n/));
      return {
        raw: language,
        name: language ? language.trim() : ""
      };
    };
    matter2.cache = {};
    matter2.clearCache = function() {
      matter2.cache = {};
    };
    module2.exports = matter2;
  }
});

