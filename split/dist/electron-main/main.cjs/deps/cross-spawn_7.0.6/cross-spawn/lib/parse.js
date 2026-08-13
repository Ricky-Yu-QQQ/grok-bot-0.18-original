// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/cross-spawn@7.0.6/node_modules/cross-spawn/lib/parse.js
var require_parse4 = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/cross-spawn@7.0.6/node_modules/cross-spawn/lib/parse.js"(exports2, module2) {
    "use strict";
    var path19 = require("path");
    var resolveCommand = require_resolveCommand();
    var escape3 = require_escape();
    var readShebang = require_readShebang();
    var isWin = process.platform === "win32";
    var isExecutableRegExp = /\.(?:com|exe)$/i;
    var isCmdShimRegExp = /node_modules[\\/].bin[\\/][^\\/]+\.cmd$/i;
    function detectShebang(parsed2) {
      parsed2.file = resolveCommand(parsed2);
      const shebang = parsed2.file && readShebang(parsed2.file);
      if (shebang) {
        parsed2.args.unshift(parsed2.file);
        parsed2.command = shebang;
        return resolveCommand(parsed2);
      }
      return parsed2.file;
    }
    function parseNonShell(parsed2) {
      if (!isWin) {
        return parsed2;
      }
      const commandFile = detectShebang(parsed2);
      const needsShell = !isExecutableRegExp.test(commandFile);
      if (parsed2.options.forceShell || needsShell) {
        const needsDoubleEscapeMetaChars = isCmdShimRegExp.test(commandFile);
        parsed2.command = path19.normalize(parsed2.command);
        parsed2.command = escape3.command(parsed2.command);
        parsed2.args = parsed2.args.map((arg) => escape3.argument(arg, needsDoubleEscapeMetaChars));
        const shellCommand = [parsed2.command].concat(parsed2.args).join(" ");
        parsed2.args = ["/d", "/s", "/c", `"${shellCommand}"`];
        parsed2.command = process.env.comspec || "cmd.exe";
        parsed2.options.windowsVerbatimArguments = true;
      }
      return parsed2;
    }
    function parse10(command, args, options) {
      if (args && !Array.isArray(args)) {
        options = args;
        args = null;
      }
      args = args ? args.slice(0) : [];
      options = Object.assign({}, options);
      const parsed2 = {
        command,
        args,
        options,
        file: void 0,
        original: {
          command,
          args
        }
      };
      return options.shell ? parsed2 : parseNonShell(parsed2);
    }
    module2.exports = parse10;
  }
});

