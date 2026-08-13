// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/adm-zip@0.5.16/node_modules/adm-zip/adm-zip.js
var require_adm_zip = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/adm-zip@0.5.16/node_modules/adm-zip/adm-zip.js"(exports2, module2) {
    var Utils = require_util();
    var pth = require("path");
    var ZipEntry = require_zipEntry();
    var ZipFile = require_zipFile();
    var get_Bool = (...val) => Utils.findLast(val, (c) => typeof c === "boolean");
    var get_Str = (...val) => Utils.findLast(val, (c) => typeof c === "string");
    var get_Fun = (...val) => Utils.findLast(val, (c) => typeof c === "function");
    var defaultOptions = {
      // option "noSort" : if true it disables files sorting
      noSort: false,
      // read entries during load (initial loading may be slower)
      readEntries: false,
      // default method is none
      method: Utils.Constants.NONE,
      // file system
      fs: null
    };
    module2.exports = function(input, options) {
      let inBuffer = null;
      const opts = Object.assign(/* @__PURE__ */ Object.create(null), defaultOptions);
      if (input && "object" === typeof input) {
        if (!(input instanceof Uint8Array)) {
          Object.assign(opts, input);
          input = opts.input ? opts.input : void 0;
          if (opts.input) delete opts.input;
        }
        if (Buffer.isBuffer(input)) {
          inBuffer = input;
          opts.method = Utils.Constants.BUFFER;
          input = void 0;
        }
      }
      Object.assign(opts, options);
      const filetools = new Utils(opts);
      if (typeof opts.decoder !== "object" || typeof opts.decoder.encode !== "function" || typeof opts.decoder.decode !== "function") {
        opts.decoder = Utils.decoder;
      }
      if (input && "string" === typeof input) {
        if (filetools.fs.existsSync(input)) {
          opts.method = Utils.Constants.FILE;
          opts.filename = input;
          inBuffer = filetools.fs.readFileSync(input);
        } else {
          throw Utils.Errors.INVALID_FILENAME();
        }
      }
      const _zip = new ZipFile(inBuffer, opts);
      const { canonical, sanitize, zipnamefix } = Utils;
      function getEntry(entry) {
        if (entry && _zip) {
          var item;
          if (typeof entry === "string") item = _zip.getEntry(pth.posix.normalize(entry));
          if (typeof entry === "object" && typeof entry.entryName !== "undefined" && typeof entry.header !== "undefined") item = _zip.getEntry(entry.entryName);
          if (item) {
            return item;
          }
        }
        return null;
      }
      function fixPath(zipPath) {
        const { join: join4, normalize, sep } = pth.posix;
        return join4(".", normalize(sep + zipPath.split("\\").join(sep) + sep));
      }
      function filenameFilter(filterfn) {
        if (filterfn instanceof RegExp) {
          return /* @__PURE__ */ (function(rx) {
            return function(filename) {
              return rx.test(filename);
            };
          })(filterfn);
        } else if ("function" !== typeof filterfn) {
          return () => true;
        }
        return filterfn;
      }
      const relativePath = (local, entry) => {
        let lastChar = entry.slice(-1);
        lastChar = lastChar === filetools.sep ? filetools.sep : "";
        return pth.relative(local, entry) + lastChar;
      };
      return {
        /**
         * Extracts the given entry from the archive and returns the content as a Buffer object
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {Buffer|string} [pass] - password
         * @return Buffer or Null in case of error
         */
        readFile: function(entry, pass) {
          var item = getEntry(entry);
          return item && item.getData(pass) || null;
        },
        /**
         * Returns how many child elements has on entry (directories) on files it is always 0
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @returns {integer}
         */
        childCount: function(entry) {
          const item = getEntry(entry);
          if (item) {
            return _zip.getChildCount(item);
          }
        },
        /**
         * Asynchronous readFile
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {callback} callback
         *
         * @return Buffer or Null in case of error
         */
        readFileAsync: function(entry, callback) {
          var item = getEntry(entry);
          if (item) {
            item.getDataAsync(callback);
          } else {
            callback(null, "getEntry failed for:" + entry);
          }
        },
        /**
         * Extracts the given entry from the archive and returns the content as plain text in the given encoding
         * @param {ZipEntry|string} entry - ZipEntry object or String with the full path of the entry
         * @param {string} encoding - Optional. If no encoding is specified utf8 is used
         *
         * @return String
         */
        readAsText: function(entry, encoding) {
          var item = getEntry(entry);
          if (item) {
            var data = item.getData();
            if (data && data.length) {
              return data.toString(encoding || "utf8");
            }
          }
          return "";
        },
        /**
         * Asynchronous readAsText
         * @param {ZipEntry|string} entry ZipEntry object or String with the full path of the entry
         * @param {callback} callback
         * @param {string} [encoding] - Optional. If no encoding is specified utf8 is used
         *
         * @return String
         */
        readAsTextAsync: function(entry, callback, encoding) {
          var item = getEntry(entry);
          if (item) {
            item.getDataAsync(function(data, err) {
              if (err) {
                callback(data, err);
                return;
              }
              if (data && data.length) {
                callback(data.toString(encoding || "utf8"));
              } else {
                callback("");
              }
            });
          } else {
            callback("");
          }
        },
        /**
         * Remove the entry from the file or the entry and all it's nested directories and files if the given entry is a directory
         *
         * @param {ZipEntry|string} entry
         * @returns {void}
         */
        deleteFile: function(entry, withsubfolders = true) {
          var item = getEntry(entry);
          if (item) {
            _zip.deleteFile(item.entryName, withsubfolders);
          }
        },
        /**
         * Remove the entry from the file or directory without affecting any nested entries
         *
         * @param {ZipEntry|string} entry
         * @returns {void}
         */
        deleteEntry: function(entry) {
          var item = getEntry(entry);
          if (item) {
            _zip.deleteEntry(item.entryName);
          }
        },
        /**
         * Adds a comment to the zip. The zip must be rewritten after adding the comment.
         *
         * @param {string} comment
         */
        addZipComment: function(comment) {
          _zip.comment = comment;
        },
        /**
         * Returns the zip comment
         *
         * @return String
         */
        getZipComment: function() {
          return _zip.comment || "";
        },
        /**
         * Adds a comment to a specified zipEntry. The zip must be rewritten after adding the comment
         * The comment cannot exceed 65535 characters in length
         *
         * @param {ZipEntry} entry
         * @param {string} comment
         */
        addZipEntryComment: function(entry, comment) {
          var item = getEntry(entry);
          if (item) {
            item.comment = comment;
          }
        },
        /**
         * Returns the comment of the specified entry
         *
         * @param {ZipEntry} entry
         * @return String
         */
        getZipEntryComment: function(entry) {
          var item = getEntry(entry);
          if (item) {
            return item.comment || "";
          }
          return "";
        },
        /**
         * Updates the content of an existing entry inside the archive. The zip must be rewritten after updating the content
         *
         * @param {ZipEntry} entry
         * @param {Buffer} content
         */
        updateFile: function(entry, content) {
          var item = getEntry(entry);
          if (item) {
            item.setData(content);
          }
        },
        /**
         * Adds a file from the disk to the archive
         *
         * @param {string} localPath File to add to zip
         * @param {string} [zipPath] Optional path inside the zip
         * @param {string} [zipName] Optional name for the file
         * @param {string} [comment] Optional file comment
         */
        addLocalFile: function(localPath2, zipPath, zipName, comment) {
          if (filetools.fs.existsSync(localPath2)) {
            zipPath = zipPath ? fixPath(zipPath) : "";
            const p = pth.win32.basename(pth.win32.normalize(localPath2));
            zipPath += zipName ? zipName : p;
            const _attr = filetools.fs.statSync(localPath2);
            const data = _attr.isFile() ? filetools.fs.readFileSync(localPath2) : Buffer.alloc(0);
            if (_attr.isDirectory()) zipPath += filetools.sep;
            this.addFile(zipPath, data, comment, _attr);
          } else {
            throw Utils.Errors.FILE_NOT_FOUND(localPath2);
          }
        },
        /**
         * Callback for showing if everything was done.
         *
         * @callback doneCallback
         * @param {Error} err - Error object
         * @param {boolean} done - was request fully completed
         */
        /**
         * Adds a file from the disk to the archive
         *
         * @param {(object|string)} options - options object, if it is string it us used as localPath.
         * @param {string} options.localPath - Local path to the file.
         * @param {string} [options.comment] - Optional file comment.
         * @param {string} [options.zipPath] - Optional path inside the zip
         * @param {string} [options.zipName] - Optional name for the file
         * @param {doneCallback} callback - The callback that handles the response.
         */
        addLocalFileAsync: function(options2, callback) {
          options2 = typeof options2 === "object" ? options2 : { localPath: options2 };
          const localPath2 = pth.resolve(options2.localPath);
          const { comment } = options2;
          let { zipPath, zipName } = options2;
          const self = this;
          filetools.fs.stat(localPath2, function(err, stats) {
            if (err) return callback(err, false);
            zipPath = zipPath ? fixPath(zipPath) : "";
            const p = pth.win32.basename(pth.win32.normalize(localPath2));
            zipPath += zipName ? zipName : p;
            if (stats.isFile()) {
              filetools.fs.readFile(localPath2, function(err2, data) {
                if (err2) return callback(err2, false);
                self.addFile(zipPath, data, comment, stats);
                return setImmediate(callback, void 0, true);
              });
            } else if (stats.isDirectory()) {
              zipPath += filetools.sep;
              self.addFile(zipPath, Buffer.alloc(0), comment, stats);
              return setImmediate(callback, void 0, true);
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {string} localPath - local path to the folder
         * @param {string} [zipPath] - optional path inside zip
         * @param {(RegExp|function)} [filter] - optional RegExp or Function if files match will be included.
         */
        addLocalFolder: function(localPath2, zipPath, filter) {
          filter = filenameFilter(filter);
          zipPath = zipPath ? fixPath(zipPath) : "";
          localPath2 = pth.normalize(localPath2);
          if (filetools.fs.existsSync(localPath2)) {
            const items = filetools.findFiles(localPath2);
            const self = this;
            if (items.length) {
              for (const filepath of items) {
                const p = pth.join(zipPath, relativePath(localPath2, filepath));
                if (filter(p)) {
                  self.addLocalFile(filepath, pth.dirname(p));
                }
              }
            }
          } else {
            throw Utils.Errors.FILE_NOT_FOUND(localPath2);
          }
        },
        /**
         * Asynchronous addLocalFolder
         * @param {string} localPath
         * @param {callback} callback
         * @param {string} [zipPath] optional path inside zip
         * @param {RegExp|function} [filter] optional RegExp or Function if files match will
         *               be included.
         */
        addLocalFolderAsync: function(localPath2, callback, zipPath, filter) {
          filter = filenameFilter(filter);
          zipPath = zipPath ? fixPath(zipPath) : "";
          localPath2 = pth.normalize(localPath2);
          var self = this;
          filetools.fs.open(localPath2, "r", function(err) {
            if (err && err.code === "ENOENT") {
              callback(void 0, Utils.Errors.FILE_NOT_FOUND(localPath2));
            } else if (err) {
              callback(void 0, err);
            } else {
              var items = filetools.findFiles(localPath2);
              var i = -1;
              var next = function() {
                i += 1;
                if (i < items.length) {
                  var filepath = items[i];
                  var p = relativePath(localPath2, filepath).split("\\").join("/");
                  p = p.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7E]/g, "");
                  if (filter(p)) {
                    filetools.fs.stat(filepath, function(er0, stats) {
                      if (er0) callback(void 0, er0);
                      if (stats.isFile()) {
                        filetools.fs.readFile(filepath, function(er1, data) {
                          if (er1) {
                            callback(void 0, er1);
                          } else {
                            self.addFile(zipPath + p, data, "", stats);
                            next();
                          }
                        });
                      } else {
                        self.addFile(zipPath + p + "/", Buffer.alloc(0), "", stats);
                        next();
                      }
                    });
                  } else {
                    process.nextTick(() => {
                      next();
                    });
                  }
                } else {
                  callback(true, void 0);
                }
              };
              next();
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {object | string} options - options object, if it is string it us used as localPath.
         * @param {string} options.localPath - Local path to the folder.
         * @param {string} [options.zipPath] - optional path inside zip.
         * @param {RegExp|function} [options.filter] - optional RegExp or Function if files match will be included.
         * @param {function|string} [options.namefix] - optional function to help fix filename
         * @param {doneCallback} callback - The callback that handles the response.
         *
         */
        addLocalFolderAsync2: function(options2, callback) {
          const self = this;
          options2 = typeof options2 === "object" ? options2 : { localPath: options2 };
          localPath = pth.resolve(fixPath(options2.localPath));
          let { zipPath, filter, namefix } = options2;
          if (filter instanceof RegExp) {
            filter = /* @__PURE__ */ (function(rx) {
              return function(filename) {
                return rx.test(filename);
              };
            })(filter);
          } else if ("function" !== typeof filter) {
            filter = function() {
              return true;
            };
          }
          zipPath = zipPath ? fixPath(zipPath) : "";
          if (namefix == "latin1") {
            namefix = (str) => str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\x20-\x7E]/g, "");
          }
          if (typeof namefix !== "function") namefix = (str) => str;
          const relPathFix = (entry) => pth.join(zipPath, namefix(relativePath(localPath, entry)));
          const fileNameFix = (entry) => pth.win32.basename(pth.win32.normalize(namefix(entry)));
          filetools.fs.open(localPath, "r", function(err) {
            if (err && err.code === "ENOENT") {
              callback(void 0, Utils.Errors.FILE_NOT_FOUND(localPath));
            } else if (err) {
              callback(void 0, err);
            } else {
              filetools.findFilesAsync(localPath, function(err2, fileEntries) {
                if (err2) return callback(err2);
                fileEntries = fileEntries.filter((dir) => filter(relPathFix(dir)));
                if (!fileEntries.length) callback(void 0, false);
                setImmediate(
                  fileEntries.reverse().reduce(function(next, entry) {
                    return function(err3, done) {
                      if (err3 || done === false) return setImmediate(next, err3, false);
                      self.addLocalFileAsync(
                        {
                          localPath: entry,
                          zipPath: pth.dirname(relPathFix(entry)),
                          zipName: fileNameFix(entry)
                        },
                        next
                      );
                    };
                  }, callback)
                );
              });
            }
          });
        },
        /**
         * Adds a local directory and all its nested files and directories to the archive
         *
         * @param {string} localPath - path where files will be extracted
         * @param {object} props - optional properties
         * @param {string} [props.zipPath] - optional path inside zip
         * @param {RegExp|function} [props.filter] - optional RegExp or Function if files match will be included.
         * @param {function|string} [props.namefix] - optional function to help fix filename
         */
        addLocalFolderPromise: function(localPath2, props) {
          return new Promise((resolve2, reject) => {
            this.addLocalFolderAsync2(Object.assign({ localPath: localPath2 }, props), (err, done) => {
              if (err) reject(err);
              if (done) resolve2(this);
            });
          });
        },
        /**
         * Allows you to create a entry (file or directory) in the zip file.
         * If you want to create a directory the entryName must end in / and a null buffer should be provided.
         * Comment and attributes are optional
         *
         * @param {string} entryName
         * @param {Buffer | string} content - file content as buffer or utf8 coded string
         * @param {string} [comment] - file comment
         * @param {number | object} [attr] - number as unix file permissions, object as filesystem Stats object
         */
        addFile: function(entryName, content, comment, attr) {
          entryName = zipnamefix(entryName);
          let entry = getEntry(entryName);
          const update = entry != null;
          if (!update) {
            entry = new ZipEntry(opts);
            entry.entryName = entryName;
          }
          entry.comment = comment || "";
          const isStat = "object" === typeof attr && attr instanceof filetools.fs.Stats;
          if (isStat) {
            entry.header.time = attr.mtime;
          }
          var fileattr = entry.isDirectory ? 16 : 0;
          let unix = entry.isDirectory ? 16384 : 32768;
          if (isStat) {
            unix |= 4095 & attr.mode;
          } else if ("number" === typeof attr) {
            unix |= 4095 & attr;
          } else {
            unix |= entry.isDirectory ? 493 : 420;
          }
          fileattr = (fileattr | unix << 16) >>> 0;
          entry.attr = fileattr;
          entry.setData(content);
          if (!update) _zip.setEntry(entry);
          return entry;
        },
        /**
         * Returns an array of ZipEntry objects representing the files and folders inside the archive
         *
         * @param {string} [password]
         * @returns Array
         */
        getEntries: function(password) {
          _zip.password = password;
          return _zip ? _zip.entries : [];
        },
        /**
         * Returns a ZipEntry object representing the file or folder specified by ``name``.
         *
         * @param {string} name
         * @return ZipEntry
         */
        getEntry: function(name) {
          return getEntry(name);
        },
        getEntryCount: function() {
          return _zip.getEntryCount();
        },
        forEach: function(callback) {
          return _zip.forEach(callback);
        },
        /**
         * Extracts the given entry to the given targetPath
         * If the entry is a directory inside the archive, the entire directory and it's subdirectories will be extracted
         *
         * @param {string|ZipEntry} entry - ZipEntry object or String with the full path of the entry
         * @param {string} targetPath - Target folder where to write the file
         * @param {boolean} [maintainEntryPath=true] - If maintainEntryPath is true and the entry is inside a folder, the entry folder will be created in targetPath as well. Default is TRUE
         * @param {boolean} [overwrite=false] - If the file already exists at the target path, the file will be overwriten if this is true.
         * @param {boolean} [keepOriginalPermission=false] - The file will be set as the permission from the entry if this is true.
         * @param {string} [outFileName] - String If set will override the filename of the extracted file (Only works if the entry is a file)
         *
         * @return Boolean
         */
        extractEntryTo: function(entry, targetPath, maintainEntryPath, overwrite, keepOriginalPermission, outFileName) {
          overwrite = get_Bool(false, overwrite);
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          maintainEntryPath = get_Bool(true, maintainEntryPath);
          outFileName = get_Str(keepOriginalPermission, outFileName);
          var item = getEntry(entry);
          if (!item) {
            throw Utils.Errors.NO_ENTRY();
          }
          var entryName = canonical(item.entryName);
          var target = sanitize(targetPath, outFileName && !item.isDirectory ? outFileName : maintainEntryPath ? entryName : pth.basename(entryName));
          if (item.isDirectory) {
            var children = _zip.getEntryChildren(item);
            children.forEach(function(child) {
              if (child.isDirectory) return;
              var content2 = child.getData();
              if (!content2) {
                throw Utils.Errors.CANT_EXTRACT_FILE();
              }
              var name = canonical(child.entryName);
              var childName = sanitize(targetPath, maintainEntryPath ? name : pth.basename(name));
              const fileAttr2 = keepOriginalPermission ? child.header.fileAttr : void 0;
              filetools.writeFileTo(childName, content2, overwrite, fileAttr2);
            });
            return true;
          }
          var content = item.getData(_zip.password);
          if (!content) throw Utils.Errors.CANT_EXTRACT_FILE();
          if (filetools.fs.existsSync(target) && !overwrite) {
            throw Utils.Errors.CANT_OVERRIDE();
          }
          const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
          filetools.writeFileTo(target, content, overwrite, fileAttr);
          return true;
        },
        /**
         * Test the archive
         * @param {string} [pass]
         */
        test: function(pass) {
          if (!_zip) {
            return false;
          }
          for (var entry in _zip.entries) {
            try {
              if (entry.isDirectory) {
                continue;
              }
              var content = _zip.entries[entry].getData(pass);
              if (!content) {
                return false;
              }
            } catch (err) {
              return false;
            }
          }
          return true;
        },
        /**
         * Extracts the entire archive to the given location
         *
         * @param {string} targetPath Target location
         * @param {boolean} [overwrite=false] If the file already exists at the target path, the file will be overwriten if this is true.
         *                  Default is FALSE
         * @param {boolean} [keepOriginalPermission=false] The file will be set as the permission from the entry if this is true.
         *                  Default is FALSE
         * @param {string|Buffer} [pass] password
         */
        extractAllTo: function(targetPath, overwrite, keepOriginalPermission, pass) {
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          pass = get_Str(keepOriginalPermission, pass);
          overwrite = get_Bool(false, overwrite);
          if (!_zip) throw Utils.Errors.NO_ZIP();
          _zip.entries.forEach(function(entry) {
            var entryName = sanitize(targetPath, canonical(entry.entryName));
            if (entry.isDirectory) {
              filetools.makeDir(entryName);
              return;
            }
            var content = entry.getData(pass);
            if (!content) {
              throw Utils.Errors.CANT_EXTRACT_FILE();
            }
            const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
            filetools.writeFileTo(entryName, content, overwrite, fileAttr);
            try {
              filetools.fs.utimesSync(entryName, entry.header.time, entry.header.time);
            } catch (err) {
              throw Utils.Errors.CANT_EXTRACT_FILE();
            }
          });
        },
        /**
         * Asynchronous extractAllTo
         *
         * @param {string} targetPath Target location
         * @param {boolean} [overwrite=false] If the file already exists at the target path, the file will be overwriten if this is true.
         *                  Default is FALSE
         * @param {boolean} [keepOriginalPermission=false] The file will be set as the permission from the entry if this is true.
         *                  Default is FALSE
         * @param {function} callback The callback will be executed when all entries are extracted successfully or any error is thrown.
         */
        extractAllToAsync: function(targetPath, overwrite, keepOriginalPermission, callback) {
          callback = get_Fun(overwrite, keepOriginalPermission, callback);
          keepOriginalPermission = get_Bool(false, keepOriginalPermission);
          overwrite = get_Bool(false, overwrite);
          if (!callback) {
            return new Promise((resolve2, reject) => {
              this.extractAllToAsync(targetPath, overwrite, keepOriginalPermission, function(err) {
                if (err) {
                  reject(err);
                } else {
                  resolve2(this);
                }
              });
            });
          }
          if (!_zip) {
            callback(Utils.Errors.NO_ZIP());
            return;
          }
          targetPath = pth.resolve(targetPath);
          const getPath = (entry) => sanitize(targetPath, pth.normalize(canonical(entry.entryName)));
          const getError = (msg, file) => new Error(msg + ': "' + file + '"');
          const dirEntries = [];
          const fileEntries = [];
          _zip.entries.forEach((e) => {
            if (e.isDirectory) {
              dirEntries.push(e);
            } else {
              fileEntries.push(e);
            }
          });
          for (const entry of dirEntries) {
            const dirPath = getPath(entry);
            const dirAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
            try {
              filetools.makeDir(dirPath);
              if (dirAttr) filetools.fs.chmodSync(dirPath, dirAttr);
              filetools.fs.utimesSync(dirPath, entry.header.time, entry.header.time);
            } catch (er) {
              callback(getError("Unable to create folder", dirPath));
            }
          }
          fileEntries.reverse().reduce(function(next, entry) {
            return function(err) {
              if (err) {
                next(err);
              } else {
                const entryName = pth.normalize(canonical(entry.entryName));
                const filePath = sanitize(targetPath, entryName);
                entry.getDataAsync(function(content, err_1) {
                  if (err_1) {
                    next(err_1);
                  } else if (!content) {
                    next(Utils.Errors.CANT_EXTRACT_FILE());
                  } else {
                    const fileAttr = keepOriginalPermission ? entry.header.fileAttr : void 0;
                    filetools.writeFileToAsync(filePath, content, overwrite, fileAttr, function(succ) {
                      if (!succ) {
                        next(getError("Unable to write file", filePath));
                      }
                      filetools.fs.utimes(filePath, entry.header.time, entry.header.time, function(err_2) {
                        if (err_2) {
                          next(getError("Unable to set times", filePath));
                        } else {
                          next();
                        }
                      });
                    });
                  }
                });
              }
            };
          }, callback)();
        },
        /**
         * Writes the newly created zip file to disk at the specified location or if a zip was opened and no ``targetFileName`` is provided, it will overwrite the opened zip
         *
         * @param {string} targetFileName
         * @param {function} callback
         */
        writeZip: function(targetFileName, callback) {
          if (arguments.length === 1) {
            if (typeof targetFileName === "function") {
              callback = targetFileName;
              targetFileName = "";
            }
          }
          if (!targetFileName && opts.filename) {
            targetFileName = opts.filename;
          }
          if (!targetFileName) return;
          var zipData = _zip.compressToBuffer();
          if (zipData) {
            var ok = filetools.writeFileTo(targetFileName, zipData, true);
            if (typeof callback === "function") callback(!ok ? new Error("failed") : null, "");
          }
        },
        /**
                 *
                 * @param {string} targetFileName
                 * @param {object} [props]
                 * @param {boolean} [props.overwrite=true] If the file already exists at the target path, the file will be overwriten if this is true.
                 * @param {boolean} [props.perm] The file will be set as the permission from the entry if this is true.
        
                 * @returns {Promise<void>}
                 */
        writeZipPromise: function(targetFileName, props) {
          const { overwrite, perm } = Object.assign({ overwrite: true }, props);
          return new Promise((resolve2, reject) => {
            if (!targetFileName && opts.filename) targetFileName = opts.filename;
            if (!targetFileName) reject("ADM-ZIP: ZIP File Name Missing");
            this.toBufferPromise().then((zipData) => {
              const ret = (done) => done ? resolve2(done) : reject("ADM-ZIP: Wasn't able to write zip file");
              filetools.writeFileToAsync(targetFileName, zipData, overwrite, perm, ret);
            }, reject);
          });
        },
        /**
         * @returns {Promise<Buffer>} A promise to the Buffer.
         */
        toBufferPromise: function() {
          return new Promise((resolve2, reject) => {
            _zip.toAsyncBuffer(resolve2, reject);
          });
        },
        /**
         * Returns the content of the entire zip file as a Buffer object
         *
         * @prop {function} [onSuccess]
         * @prop {function} [onFail]
         * @prop {function} [onItemStart]
         * @prop {function} [onItemEnd]
         * @returns {Buffer}
         */
        toBuffer: function(onSuccess, onFail, onItemStart, onItemEnd) {
          if (typeof onSuccess === "function") {
            _zip.toAsyncBuffer(onSuccess, onFail, onItemStart, onItemEnd);
            return null;
          }
          return _zip.compressToBuffer();
        }
      };
    };
  }
});

// src/electron-dev-controls/main.cts
var import_electron2 = require("electron");

// src/electron-main/dev/dev-controls-window.ts
var import_node_child_process3 = require("node:child_process");
var import_promises = require("node:fs/promises");
var import_node_path5 = __toESM(require("node:path"), 1);

// dune/src/internal/rpc/contract.ts
function declareRpcContract(edge, ...events) {
  return { edge, hasEvents: events.length > 0 };
}

// dune/src/internal/rpc/edge.ts
function edgeFamily() {
  return (trust, methods) => {
    const stamped = {};
    for (const [name, run] of Object.entries(methods)) {
      stamped[name] = { trust, run };
    }
    return stamped;
  };
}
var EDGE_UNTRUSTED_SENDER = "edge/untrusted-sender";
var EDGE_HANDLER_FAILED = "edge/handler-failed";
var EdgeCallFailure = class extends Error {
  code;
  detail;
  constructor(failure) {
    super(`${failure.code}: ${failure.detail}`);
    this.name = "EdgeCallFailure";
    this.code = failure.code;
    this.detail = failure.detail;
  }
};
var EdgeTrustPolicyMissingError = class extends Error {
  constructor(claim) {
    super(
      `serveEdge(${claim.edge}): "${claim.method}" names undeclared trust policy "${claim.trust}".`
    );
    this.name = "EdgeTrustPolicyMissingError";
  }
};
function methodChannel(edge, method) {
  return `sand-rpc:${edge}:m:${method}`;
}
function eventChannel(edge, event) {
  return `sand-rpc:${edge}:e:${event}`;
}
function serveEdge(contract, table, options) {
  const handlers = options.handlers;
  const channels = [];
  for (const method of Object.keys(table)) {
    const handler = handlers[method];
    if (handler == null) {
      throw new EdgeTrustPolicyMissingError({
        edge: contract.edge,
        method,
        trust: "<missing handler>"
      });
    }
    const policy = options.trust[handler.trust];
    if (policy == null) {
      throw new EdgeTrustPolicyMissingError({ edge: contract.edge, method, trust: handler.trust });
    }
    const channel = methodChannel(contract.edge, method);
    channels.push(channel);
    options.transport.handle(channel, async (sender, payload) => {
      if (policy.kind === "require" && !policy.test(sender)) {
        options.report?.({ method, trust: handler.trust });
        return {
          ok: false,
          failure: { code: EDGE_UNTRUSTED_SENDER, detail: policy.denial }
        };
      }
      try {
        return { ok: true, value: await handler.run(payload, sender) };
      } catch (error) {
        if (error instanceof EdgeCallFailure) {
          return { ok: false, failure: { code: error.code, detail: error.detail } };
        }
        const detail = error instanceof Error ? error.message : String(error);
        return { ok: false, failure: { code: EDGE_HANDLER_FAILED, detail } };
      }
    });
  }
  let disposed = false;
  return {
    emit: (event, payload) => {
      options.transport.broadcast(eventChannel(contract.edge, event), payload);
    },
    dispose: () => {
      if (disposed) return;
      disposed = true;
      for (const channel of channels) {
        options.transport.removeHandler(channel);
      }
    }
  };
}

// dune/src/internal/scheduling/clock.ts
var realClock = {
  now: () => Date.now(),
  monotonicNow: () => performance.now(),
  schedule(delayMs, fn) {
    assertDelay(delayMs);
    let active = true;
    const timer = globalThis.setTimeout(() => {
      if (!active) return;
      active = false;
      fn();
    }, delayMs);
    timer.unref?.();
    return {
      dispose() {
        if (!active) return;
        active = false;
        globalThis.clearTimeout(timer);
      }
    };
  }
};
function assertDelay(delayMs) {
  if (!Number.isFinite(delayMs) || delayMs < 0) {
    throw new RangeError("delayMs must be a finite non-negative number");
  }
}

// dune/src/internal/scheduling/policies.ts
var DeadlineExceededError = class extends Error {
  constructor(policyName) {
    super(`Deadline exceeded for ${policyName}`);
    this.policyName = policyName;
    this.name = "DeadlineExceededError";
  }
  policyName;
  code = "deadline_exceeded";
};
function createDeadlinePolicy(clock, options) {
  assertName(options.name);
  assertDuration(options.timeoutMs, "timeoutMs");
  return {
    name: options.name,
    async run(work, signal) {
      if (signal?.aborted) throw abortReason(signal);
      const controller = new AbortController();
      let rejectTimeout = () => {
      };
      const timeout = new Promise((_, reject) => {
        rejectTimeout = reject;
      });
      let rejectCancellation = () => {
      };
      const cancellation = new Promise((_, reject) => {
        rejectCancellation = reject;
      });
      let removeAbortListener = () => {
      };
      if (signal != null) {
        const abort = () => {
          const reason = abortReason(signal);
          rejectCancellation(reason);
          controller.abort(reason);
        };
        signal.addEventListener("abort", abort, { once: true });
        removeAbortListener = () => signal.removeEventListener("abort", abort);
      }
      const deadline = clock.schedule(options.timeoutMs, () => {
        const error = new DeadlineExceededError(options.name);
        rejectTimeout(error);
        controller.abort(error);
      });
      try {
        return await Promise.race([work(controller.signal), timeout, cancellation]);
      } finally {
        deadline.dispose();
        removeAbortListener();
      }
    }
  };
}
function abortReason(signal) {
  return signal.reason ?? createAbortError();
}
function createAbortError() {
  const error = new Error("Operation aborted");
  error.name = "AbortError";
  return error;
}
function assertName(name, field = "name") {
  if (name.trim().length === 0) {
    throw new TypeError(`${field} must not be empty`);
  }
}
function assertDuration(value, name) {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError(`${name} must be a finite non-negative number`);
  }
}

// dune/src/scheduling.ts
function createDeadlinePolicy2(options) {
  return createDeadlinePolicy(realClock, options);
}

// src/electron-main/dev/dev-controls-window.ts
var import_electron = require("electron");

// src/host/host-paths.ts
var import_node_os = require("node:os");
var import_node_path = require("node:path");

// src/shared/node/sand-variant.ts
function isSandPackaged() {
  return process.env.SAND_PACKAGED === "1";
}
function isSandLabBuild() {
  return process.env.SAND_LAB === "1";
}
function getSandVariant() {
  return !isSandPackaged() ? "sand-dev" : isSandLabBuild() ? "sand-lab" : "sand";
}

// src/host/host-paths.ts
var SAND_DATA_ROOT_ENV = "SAND_DATA_ROOT";
var SAND_PRODUCTION_DATA_DIRNAME = ".grokbot";
var SAND_USER_DATA_DIR_ENV = "SAND_USER_DATA_DIR";
var SAND_DATA_DIRNAME = "sand-data";
var USER_DATA_DIR_FLAG = "--user-data-dir";
var SAND_BOX_HOME_DIR = "/home/box";
var SAND_BOX_DATA_ROOT = `${SAND_BOX_HOME_DIR}/${SAND_DATA_DIRNAME}`;
var SAND_BOX_MODEL_VISIBLE_DATA_ROOT = `${SAND_BOX_HOME_DIR}/agent-data`;
function readUserDataDirArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === USER_DATA_DIR_FLAG) {
      const next = argv[i + 1];
      return next != null && !next.startsWith("--") ? next : null;
    }
    const prefix = `${USER_DATA_DIR_FLAG}=`;
    if (arg.startsWith(prefix)) return arg.slice(prefix.length);
  }
  return null;
}
function resolveSandUserDataDir(argv = [], env = process.env, cwd = process.cwd()) {
  const raw = readUserDataDirArg(argv) ?? env[SAND_USER_DATA_DIR_ENV];
  const trimmed = raw?.trim();
  if (trimmed == null || trimmed.length === 0) return null;
  return (0, import_node_path.isAbsolute)(trimmed) ? trimmed : (0, import_node_path.resolve)(cwd, trimmed);
}
function getSandProductionRootDir(homeDir = (0, import_node_os.homedir)()) {
  return (0, import_node_path.join)(homeDir, SAND_PRODUCTION_DATA_DIRNAME);
}
function resolveSandDataRootOverride(env = process.env) {
  const override = env[SAND_DATA_ROOT_ENV]?.trim();
  return override != null && override.length > 0 && (0, import_node_path.isAbsolute)(override) ? override : null;
}
function getSandRootDir(homeDir = (0, import_node_os.homedir)()) {
  const override = resolveSandDataRootOverride();
  if (override != null) return override;
  const userDataDir = resolveSandUserDataDir([], process.env);
  if (userDataDir != null) {
    return (0, import_node_path.join)(userDataDir, SAND_DATA_DIRNAME);
  }
  const variant = getSandVariant();
  return variant === "sand" ? getSandProductionRootDir(homeDir) : (0, import_node_path.join)(homeDir, ".cursor", variant);
}

// src/shared/desktop.ts
var SAND_THEME_PREFERENCES = ["system", "light", "dark"];
function isSandThemePreference(value) {
  return typeof value === "string" && SAND_THEME_PREFERENCES.includes(value);
}
function isSandThemeState(value) {
  if (typeof value !== "object" || value == null || Array.isArray(value)) return false;
  if (!("preference" in value) || !isSandThemePreference(value.preference)) return false;
  return "resolved" in value && (value.resolved === "light" || value.resolved === "dark");
}

// src/shared/rpc/dev-controls.ts
var devControlsRpcContract = declareRpcContract("dev-controls");
var DEV_CONTROLS_METHOD_TABLE = {
  restartElectron: { args: "none" },
  reloadWindow: { args: "none" },
  restartOnboarding: { args: "none" },
  skipOnboarding: { args: "none" },
  themeStatus: { args: "none" },
  setThemePreference: { args: "object" },
  boxStatus: { args: "none" },
  boxHealth: { args: "none" },
  upgradeHost: { args: "none" },
  pokeHostUpgrade: { args: "none" },
  rebuildBox: { args: "none" },
  tailLogs: { args: "none" },
  startBox: { args: "none" },
  teardownBox: { args: "none" },
  nukeBox: { args: "none" },
  openDesktop: { args: "none" },
  boxStoreStatus: { args: "none" },
  boxStoreSnapshotNow: { args: "none" },
  boxStoreLogs: { args: "none" },
  boxStoreRecreateFresh: { args: "none" },
  boxStoreClear: { args: "none" },
  attachProdBoxStatus: { args: "none" },
  setAttachProdBoxEnabled: { args: "object" },
  setWidgetGallery: { args: "object" },
  gatewayOfflineStatus: { args: "none" },
  setGatewayOffline: { args: "object" },
  onePasswordCliStatus: { args: "none" },
  prepareOnePasswordCli: { args: "none" },
  cancelOnePasswordCliPrepare: { args: "none" },
  onePasswordAccounts: { args: "none" },
  onePasswordVaults: { args: "none" },
  onePasswordFindVault: { args: "none" },
  onePasswordSyntheticProvisioning: { args: "none" }
};

// src/electron-main/desktop-edge-failures.ts
var PRE_INSTALL_BUFFER_CAP = 32;
var reporter;
var pendingPreInstall = [];
function errorClassOf(error) {
  if (!(error instanceof Error)) return typeof error;
  return error.name.length > 0 ? error.name : "Error";
}
function reportDesktopEdgeFailure(area, leg, error) {
  reportDesktopEdgeFailureClass(area, leg, errorClassOf(error));
}
function reportDesktopEdgeFailureClass(area, leg, errorClass) {
  const failure = { area, leg, errorClass };
  if (reporter != null) {
    reporter(failure);
    return;
  }
  if (pendingPreInstall.length >= PRE_INSTALL_BUFFER_CAP) return;
  pendingPreInstall.push(failure);
}

// src/electron-main/onepassword/onepassword-cli-dev-controls.ts
var import_node_path3 = __toESM(require("node:path"), 1);

// src/shared/invariant.ts
var SandInvariantViolation = class extends Error {
  constructor(message) {
    super(message);
    this.name = "SandInvariantViolation";
  }
};
var installedReporter = null;
var STRIPPED_MESSAGE = "Invariant violation (message stripped in packaged builds; the stack identifies the site)";
function messagesStripped() {
  return true;
}
var FRAME_LINE = /^at /;
var OWN_FRAME = /^at (?:new SandInvariantViolation\b|invariant\b|installInvariantReporter\b)/;
function topApplicationFrame(violation) {
  const stack = violation.stack;
  if (stack == null || !stack.startsWith(headerOf(violation))) return null;
  for (const raw of stack.slice(headerOf(violation).length).split("\n")) {
    const frame = raw.trim();
    if (!FRAME_LINE.test(frame) || OWN_FRAME.test(frame)) continue;
    return frame;
  }
  return null;
}
function headerOf(violation) {
  return violation.message === "" ? violation.name : `${violation.name}: ${violation.message}`;
}
function invariant(condition, message) {
  if (condition) return;
  let violationMessage;
  if (messagesStripped()) {
    violationMessage = STRIPPED_MESSAGE;
  } else if (typeof message === "function") {
    violationMessage = message();
  } else {
    violationMessage = message;
  }
  const violation = new SandInvariantViolation(violationMessage);
  installedReporter?.({ name: violation.name, frame: topApplicationFrame(violation) });
  throw violation;
}

// src/electron-main/onepassword/onepassword-cli-runtime.ts
var import_node_child_process = require("node:child_process");
var import_node_crypto = require("node:crypto");
var import_node_fs = require("node:fs");
var import_node_path2 = require("node:path");
var import_adm_zip = __toESM(require_adm_zip(), 1);

// src/shared/node/async.ts
function delay(ms, signal) {
  return delayWith(realClock, ms, signal);
}
function delayWith(clock, ms, signal) {
  return new Promise((resolve2) => {
    if (signal?.aborted === true) {
      resolve2();
      return;
    }
    const onAbort = () => {
      scheduled.dispose();
      resolve2();
    };
    const scheduled = clock.schedule(Number.isFinite(ms) && ms > 0 ? ms : 0, () => {
      signal?.removeEventListener("abort", onAbort);
      resolve2();
    });
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

// src/electron-main/onepassword/onepassword-cli-runtime.ts
var MANAGED_ONEPASSWORD_CLI_VERSION = "2.35.0";
var ONEPASSWORD_CODESIGN_REQUIREMENT = 'identifier "com.1password.op" and anchor apple generic and certificate leaf[subject.OU] = "2BUA8C4S2C"';
var SAND_OP_LAUNCHER_IDENTIFIER_REQUIREMENT = 'identifier "sand-op-launcher"';
var SAND_OP_LAUNCHER_CODESIGN_REQUIREMENT = `${SAND_OP_LAUNCHER_IDENTIFIER_REQUIREMENT} and anchor apple generic and certificate leaf[subject.OU] = "DCNK4UB866"`;
var ONEPASSWORD_SYSTEM_CLI_PATHS = [
  "/opt/homebrew/bin/op",
  "/usr/local/bin/op",
  "/usr/bin/op"
];
var MAX_ARCHIVE_BYTES = 64 * 1024 * 1024;
var MAX_EXECUTABLE_BYTES = 64 * 1024 * 1024;
var MAX_PROCESS_OUTPUT_BYTES = 16 * 1024;
var DOWNLOAD_TIMEOUT_MS = 6e4;
var VERIFY_TIMEOUT_MS = 15e3;
var VERSION_TIMEOUT_MS = 15e3;
var ALLOWED_ARCHIVE_CONTENT_TYPES = /* @__PURE__ */ new Set([
  "application/zip",
  "application/octet-stream",
  "binary/octet-stream"
]);
function isReadyCandidate(candidate) {
  return candidate.state === "ready";
}
function defaultProcess(file, args, options) {
  return new Promise((resolve2, reject) => {
    (0, import_node_child_process.execFile)(
      file,
      [...args],
      {
        signal: options.signal,
        timeout: options.timeoutMs,
        maxBuffer: options.maxBufferBytes,
        windowsHide: true,
        env: options.env == null ? process.env : { ...options.env }
      },
      (error, stdout, stderr) => {
        if (error != null) {
          reject(error);
          return;
        }
        resolve2({ stdout: stdout.toString(), stderr: stderr.toString() });
      }
    );
  });
}
var SandOnePasswordCliError = class extends Error {
};
function strictOpEntry(archive) {
  if (archive.byteLength === 0 || archive.byteLength > MAX_ARCHIVE_BYTES) {
    throw new SandOnePasswordCliError("The 1Password CLI archive size is invalid.");
  }
  let zip;
  try {
    zip = new import_adm_zip.default(Buffer.from(archive.buffer, archive.byteOffset, archive.byteLength));
  } catch {
    throw new SandOnePasswordCliError("The 1Password CLI archive is invalid.");
  }
  const entries = zip.getEntries();
  const names = new Set(entries.map((entry2) => entry2.entryName));
  if (entries.length !== 2 || !names.has("op") || !names.has("op.sig")) {
    throw new SandOnePasswordCliError("The 1Password CLI archive has unexpected entries.");
  }
  const entry = entries.find((candidate) => candidate.entryName === "op");
  const signature = entries.find((candidate) => candidate.entryName === "op.sig");
  if (entry == null || entry.isDirectory || entry.header.size <= 0 || entry.header.size > MAX_EXECUTABLE_BYTES) {
    throw new SandOnePasswordCliError("The 1Password CLI archive does not contain a valid op.");
  }
  if (signature == null || signature.isDirectory || signature.header.size <= 0 || signature.header.size > 4 * 1024) {
    throw new SandOnePasswordCliError("The 1Password CLI archive signature entry is invalid.");
  }
  const unixMode = entry.attr >>> 16 & 65535;
  const signatureMode = signature.attr >>> 16 & 65535;
  if ((unixMode & 61440) === 40960 || (signatureMode & 61440) === 40960) {
    throw new SandOnePasswordCliError("The 1Password CLI archive entry cannot be a symlink.");
  }
  const executable = entry.getData();
  if (executable.byteLength !== entry.header.size || executable.byteLength > MAX_EXECUTABLE_BYTES) {
    throw new SandOnePasswordCliError("The 1Password CLI executable size is invalid.");
  }
  return executable;
}
function versionIsBounded(raw) {
  const version = raw.trim();
  return /^2\.\d{1,3}\.\d{1,3}(?:[-+][0-9A-Za-z.-]{1,64})?$/.test(version) ? version : null;
}
var SandOnePasswordCliRuntime = class {
  constructor(options) {
    this.options = options;
    this.platform = options.platform ?? process.platform;
    this.arch = options.arch ?? process.arch;
    this.systemPaths = options.systemPaths ?? ONEPASSWORD_SYSTEM_CLI_PATHS;
    this.download = options.download ?? downloadFromOnePassword;
    this.runProcess = options.runProcess ?? defaultProcess;
  }
  options;
  platform;
  arch;
  systemPaths;
  download;
  runProcess;
  async resolveVerifiedLauncherPath(signal) {
    if (this.platform !== "darwin") {
      throw new SandOnePasswordCliError(
        "The secure 1Password launcher is supported on macOS only."
      );
    }
    await import_node_fs.promises.access(this.options.launcherPath, import_node_fs.constants.X_OK);
    const resolvedPath = await import_node_fs.promises.realpath(this.options.launcherPath);
    const requirement = this.options.launcherVerification === "development" ? SAND_OP_LAUNCHER_IDENTIFIER_REQUIREMENT : SAND_OP_LAUNCHER_CODESIGN_REQUIREMENT;
    await this.runProcess(
      "/usr/bin/codesign",
      ["--verify", "--strict", "--verbose=4", `-R=${requirement}`, resolvedPath],
      {
        signal,
        timeoutMs: VERIFY_TIMEOUT_MS,
        maxBufferBytes: MAX_PROCESS_OUTPUT_BYTES
      }
    );
    return resolvedPath;
  }
  get managedPath() {
    return (0, import_node_path2.join)(
      this.options.installRoot,
      `v${MANAGED_ONEPASSWORD_CLI_VERSION}`,
      this.artifactArch(),
      "op"
    );
  }
  async inspect(signal) {
    if (this.platform !== "darwin") {
      return {
        platformSupported: false,
        selected: null,
        candidates: [],
        detail: "Managed 1Password CLI is supported on macOS only"
      };
    }
    const launcherPath = await this.resolveVerifiedLauncherPath(signal);
    const candidates = await Promise.all(
      [
        ...this.systemPaths.map((path3) => [path3, "system"]),
        [this.managedPath, "managed"]
      ].map(
        async ([path3, source]) => await this.inspectCandidate(path3, source, launcherPath, signal)
      )
    );
    const readyCandidates = candidates.filter(isReadyCandidate);
    const selected = readyCandidates.find((candidate) => candidate.source === "system") ?? readyCandidates.find((candidate) => candidate.source === "managed") ?? null;
    return {
      platformSupported: true,
      selected,
      candidates,
      detail: selected != null ? `${selected.source === "system" ? "System" : "Managed"} CLI ready` : "No verified 1Password CLI is ready"
    };
  }
  async prepareManaged(signal) {
    const installation = await this.ensureManagedInstalled(signal);
    return await this.inspect(installation.committed ? new AbortController().signal : signal);
  }
  async resolveVerifiedPath(signal, options) {
    const inspected = await this.inspect(signal);
    if (inspected.selected != null) return inspected.selected.path;
    if (!options.prepareManaged) {
      throw new SandOnePasswordCliError("No verified 1Password CLI is ready.");
    }
    return (await this.ensureManagedInstalled(signal)).path;
  }
  async verify(path3, signal) {
    if (this.platform !== "darwin") {
      throw new SandOnePasswordCliError("Managed 1Password CLI is supported on macOS only.");
    }
    const resolvedPath = await import_node_fs.promises.realpath(path3);
    await this.runProcess(
      "/usr/bin/codesign",
      [
        "--verify",
        "--strict",
        "--verbose=4",
        `-R=${ONEPASSWORD_CODESIGN_REQUIREMENT}`,
        resolvedPath
      ],
      {
        signal,
        timeoutMs: VERIFY_TIMEOUT_MS,
        maxBufferBytes: MAX_PROCESS_OUTPUT_BYTES
      }
    );
  }
  async inspectCandidate(path3, source, launcherPath, signal) {
    try {
      await import_node_fs.promises.access(path3, import_node_fs.constants.X_OK);
    } catch {
      return { source, path: path3, state: "missing" };
    }
    try {
      const version = await this.readVersion({ path: path3, launcherPath, signal });
      if (version == null || source === "managed" && version !== MANAGED_ONEPASSWORD_CLI_VERSION) {
        return { source, path: path3, state: "invalid" };
      }
      return { source, path: path3, state: "ready", version, signature: "verified" };
    } catch (error) {
      if (signal.aborted) throw error;
      return { source, path: path3, state: "invalid" };
    }
  }
  async readVersion(options) {
    const resolvedPath = await import_node_fs.promises.realpath(options.path);
    const result = await this.runProcess(options.launcherPath, [resolvedPath, "--version"], {
      signal: options.signal,
      timeoutMs: VERSION_TIMEOUT_MS,
      maxBufferBytes: MAX_PROCESS_OUTPUT_BYTES,
      env: scrubbedOnePasswordEnvironment()
    });
    return versionIsBounded(result.stdout);
  }
  async ensureManagedInstalled(signal) {
    const destination = this.managedPath;
    const launcherPath = await this.resolveVerifiedLauncherPath(signal);
    try {
      await import_node_fs.promises.access(destination, import_node_fs.constants.X_OK);
      await this.verify(destination, signal);
      const version = await this.readVersion({
        path: destination,
        launcherPath,
        signal
      });
      if (version === MANAGED_ONEPASSWORD_CLI_VERSION) {
        return { path: destination, committed: false };
      }
    } catch (error) {
      if (signal.aborted) throw error;
    }
    const destinationDirectory = (0, import_node_path2.dirname)(destination);
    await import_node_fs.promises.mkdir(destinationDirectory, { recursive: true, mode: 448 });
    await import_node_fs.promises.chmod(this.options.installRoot, 448);
    await import_node_fs.promises.chmod(destinationDirectory, 448);
    const downloadController = new AbortController();
    const deadlineController = new AbortController();
    const downloadPromise = this.download(
      this.artifactUrl(this.artifactArch()),
      AbortSignal.any([signal, downloadController.signal])
    );
    const downloadOutcomePromise = downloadPromise.then(
      (archive2) => ({ kind: "download", archive: archive2 }),
      (error) => ({ kind: "error", error })
    );
    const deadlinePromise = delay(DOWNLOAD_TIMEOUT_MS, deadlineController.signal).then(() => ({
      kind: "timeout"
    }));
    const outcome = await Promise.race([downloadOutcomePromise, deadlinePromise]).finally(() => {
      deadlineController.abort();
    });
    if (outcome.kind === "timeout") {
      const timeoutError = new DOMException("1Password CLI download timed out", "TimeoutError");
      downloadController.abort(timeoutError);
      throw timeoutError;
    }
    if (outcome.kind === "error") throw outcome.error;
    const archive = outcome.archive;
    const executable = strictOpEntry(archive);
    const temporaryPath = (0, import_node_path2.join)(destinationDirectory, `.op-${process.pid}-${(0, import_node_crypto.randomUUID)()}`);
    try {
      const file = await import_node_fs.promises.open(temporaryPath, "wx", 448);
      try {
        await file.writeFile(executable);
        await file.sync();
      } finally {
        await file.close();
      }
      await import_node_fs.promises.chmod(temporaryPath, 448);
      await this.verify(temporaryPath, signal);
      const version = await this.readVersion({
        path: temporaryPath,
        launcherPath,
        signal
      });
      if (version !== MANAGED_ONEPASSWORD_CLI_VERSION) {
        throw new SandOnePasswordCliError(
          `The managed 1Password CLI did not report version ${MANAGED_ONEPASSWORD_CLI_VERSION}.`
        );
      }
      signal.throwIfAborted();
      await import_node_fs.promises.rename(temporaryPath, destination);
      const committedSignal = new AbortController().signal;
      await import_node_fs.promises.chmod(destination, 448);
      await this.verify(destination, committedSignal);
      return { path: destination, committed: true };
    } finally {
      await import_node_fs.promises.rm(temporaryPath, { force: true });
    }
  }
  artifactArch() {
    if (this.platform !== "darwin") {
      throw new SandOnePasswordCliError("Managed 1Password CLI is supported on macOS only.");
    }
    if (this.arch === "arm64") return "arm64";
    if (this.arch === "x64") return "amd64";
    throw new SandOnePasswordCliError("Unsupported macOS architecture.");
  }
  artifactUrl(arch) {
    return `https://cache.agilebits.com/dist/1P/op2/pkg/v${MANAGED_ONEPASSWORD_CLI_VERSION}/op_darwin_${arch}_v${MANAGED_ONEPASSWORD_CLI_VERSION}.zip`;
  }
};
function scrubbedOnePasswordEnvironment(env = process.env) {
  const scrubbed = {};
  for (const [key, value] of Object.entries(env)) {
    if (value == null) continue;
    if (key.startsWith("OP_")) continue;
    scrubbed[key] = value;
  }
  scrubbed.OP_CACHE = "false";
  scrubbed.OP_BIOMETRIC_UNLOCK_ENABLED = "true";
  scrubbed.OP_LOAD_DESKTOP_APP_SETTINGS = "false";
  return scrubbed;
}
async function downloadFromOnePassword(rawUrl, signal) {
  const url = new URL(rawUrl);
  const expectedPaths = /* @__PURE__ */ new Set([
    `/dist/1P/op2/pkg/v${MANAGED_ONEPASSWORD_CLI_VERSION}/op_darwin_arm64_v${MANAGED_ONEPASSWORD_CLI_VERSION}.zip`,
    `/dist/1P/op2/pkg/v${MANAGED_ONEPASSWORD_CLI_VERSION}/op_darwin_amd64_v${MANAGED_ONEPASSWORD_CLI_VERSION}.zip`
  ]);
  if (url.protocol !== "https:" || url.hostname !== "cache.agilebits.com" || url.port !== "" || url.username !== "" || url.password !== "" || url.search !== "" || url.hash !== "" || !expectedPaths.has(url.pathname)) {
    throw new SandOnePasswordCliError("The 1Password CLI download URL is not vendor-owned.");
  }
  const response = await fetch(url, { redirect: "error", signal });
  if (!response.ok) {
    if (response.body != null) {
      await response.body.cancel().catch((error) => reportDesktopEdgeFailure("onepassword", "body-cancel", error));
    }
    throw new SandOnePasswordCliError(
      `The 1Password CLI download failed with HTTP ${response.status}.`
    );
  }
  const contentType = response.headers.get("content-type")?.split(";", 1)[0]?.trim().toLowerCase();
  if (contentType == null || !ALLOWED_ARCHIVE_CONTENT_TYPES.has(contentType)) {
    if (response.body != null) {
      await response.body.cancel().catch((error) => reportDesktopEdgeFailure("onepassword", "body-cancel", error));
    }
    throw new SandOnePasswordCliError("The 1Password CLI download type could not be verified.");
  }
  const contentLength = response.headers.get("content-length");
  const length = contentLength == null ? Number.NaN : Number(contentLength);
  if (!Number.isSafeInteger(length) || length <= 0 || length > MAX_ARCHIVE_BYTES) {
    if (response.body != null) {
      await response.body.cancel().catch((error) => reportDesktopEdgeFailure("onepassword", "body-cancel", error));
    }
    throw new SandOnePasswordCliError("The 1Password CLI download size could not be verified.");
  }
  if (response.body == null) {
    throw new SandOnePasswordCliError("The 1Password CLI download body was missing.");
  }
  const reader = response.body.getReader();
  const archive = new Uint8Array(length);
  let received = 0;
  for (; ; ) {
    const next = await reader.read();
    if (next.done) break;
    const nextReceived = received + next.value.byteLength;
    if (nextReceived > MAX_ARCHIVE_BYTES || nextReceived > length) {
      await reader.cancel();
      throw new SandOnePasswordCliError("The 1Password CLI download was unexpectedly large.");
    }
    archive.set(next.value, received);
    received = nextReceived;
  }
  if (received !== length) {
    throw new SandOnePasswordCliError("The 1Password CLI download size did not match.");
  }
  return archive;
}

// src/electron-main/onepassword/onepassword-op-executor.ts
var import_node_child_process2 = require("node:child_process");

// src/electron-main/onepassword/onepassword-provisioning-contract.ts
var OnePasswordProvisioningError = class extends Error {
  constructor(code, message) {
    super(message);
    this.code = code;
    this.name = "OnePasswordProvisioningError";
  }
  code;
};
var unavailableOnePasswordProvisioningSink = {
  availability: "unavailable",
  async accept() {
    throw new OnePasswordProvisioningError(
      "sink-unavailable",
      "1Password provisioning is unavailable until a credential consumer is configured."
    );
  }
};

// src/electron-main/onepassword/onepassword-op-executor.ts
var OnePasswordProcessError = class extends Error {
  constructor(processCode, killed, failureKind2) {
    super("The 1Password CLI command failed.");
    this.processCode = processCode;
    this.killed = killed;
    this.failureKind = failureKind2;
    this.name = "OnePasswordProcessError";
  }
  processCode;
  killed;
  failureKind;
};
function failureKind(raw) {
  const text = raw.toLowerCase();
  if (text.includes("authorization prompt dismissed") || text.includes("request was denied") || text.includes("authorization denied") || text.includes("rejected")) {
    return "denied";
  }
  if (text.includes("connecting to desktop app") || text.includes("desktop app not running") || text.includes("cli is not enabled") || text.includes("couldn't connect to the 1password app") || text.includes("no accounts configured")) {
    return "integration-off";
  }
  if (text.includes("permission") || text.includes("not allowed") || text.includes("(403)") || text.includes("forbidden")) {
    return "permission";
  }
  if (text.includes("already exists") || text.includes("(409)") || text.includes("conflict")) {
    return "conflict";
  }
  if (text.includes("etimedout") || text.includes("timed out")) {
    return "timeout";
  }
  return "unknown";
}
function createOnePasswordOpExecutor() {
  return async (file, args, options) => await new Promise((resolve2, reject) => {
    (0, import_node_child_process2.execFile)(
      file,
      [...args],
      {
        signal: options.signal,
        timeout: options.timeoutMs,
        maxBuffer: options.maxBufferBytes,
        windowsHide: true,
        env: { ...options.env }
      },
      (error, stdout, stderr) => {
        if (error != null) {
          reject(
            new OnePasswordProcessError(
              Reflect.get(error, "code"),
              Reflect.get(error, "killed") === true,
              failureKind(`${error.message}
${stderr.toString()}`)
            )
          );
          return;
        }
        resolve2({ stdout: stdout.toString(), stderr: stderr.toString() });
      }
    );
  });
}
function classifyOnePasswordProcessFailure(error) {
  if (error instanceof OnePasswordProvisioningError) return error;
  if (error instanceof DOMException && (error.name === "AbortError" || error.name === "TimeoutError")) {
    return new OnePasswordProvisioningError(
      error.name === "AbortError" ? "cancelled" : "timeout",
      error.name === "AbortError" ? "The 1Password operation was canceled." : "The 1Password operation timed out."
    );
  }
  const processError = error instanceof OnePasswordProcessError ? error : void 0;
  const processCode = processError?.processCode ?? (typeof error === "object" && error != null ? Reflect.get(error, "code") : void 0);
  const killed = processError?.killed ?? (typeof error === "object" && error != null && Reflect.get(error, "killed") === true);
  if (processCode === "ENOENT") {
    return new OnePasswordProvisioningError(
      "missing-cli",
      "The secure 1Password CLI runtime is unavailable."
    );
  }
  if (processCode === "ABORT_ERR") {
    return new OnePasswordProvisioningError("cancelled", "The 1Password operation was canceled.");
  }
  const raw = error instanceof Error ? error.message : "";
  const kind = processError?.failureKind ?? failureKind(raw);
  if (killed || kind === "timeout") {
    return new OnePasswordProvisioningError(
      "timeout",
      "The 1Password desktop app did not respond in time."
    );
  }
  if (kind === "denied") {
    return new OnePasswordProvisioningError(
      "denied",
      "The request was not approved in the 1Password desktop app."
    );
  }
  if (kind === "integration-off") {
    return new OnePasswordProvisioningError(
      "integration-off",
      "1Password desktop CLI integration is unavailable."
    );
  }
  if (kind === "permission") {
    return new OnePasswordProvisioningError(
      "permission",
      "The selected 1Password account does not allow this operation."
    );
  }
  if (kind === "conflict") {
    return new OnePasswordProvisioningError(
      "conflict",
      "The requested 1Password object already exists."
    );
  }
  return new OnePasswordProvisioningError("op-error", "The secure 1Password CLI operation failed.");
}
function classifyOnePasswordRuntimeFailure(error) {
  if (error instanceof OnePasswordProvisioningError) return error;
  if (error instanceof DOMException && (error.name === "AbortError" || error.name === "TimeoutError")) {
    return new OnePasswordProvisioningError(
      error.name === "AbortError" ? "cancelled" : "timeout",
      error.name === "AbortError" ? "The 1Password operation was canceled." : "The secure 1Password runtime verification timed out."
    );
  }
  const processCode = typeof error === "object" && error != null ? Reflect.get(error, "code") : void 0;
  if (processCode === "ABORT_ERR") {
    return new OnePasswordProvisioningError("cancelled", "The 1Password operation was canceled.");
  }
  if (processCode === "ENOENT") {
    return new OnePasswordProvisioningError(
      "missing-cli",
      "The secure 1Password CLI runtime is unavailable."
    );
  }
  return new OnePasswordProvisioningError(
    "op-error",
    "The secure 1Password runtime failed verification."
  );
}

// src/electron-main/onepassword/onepassword-provisioning-bridge.ts
var MINIMUM_SUPPORTED_VERSION = [2, 35, 0];
var MAX_JSON_OUTPUT_BYTES = 1024 * 1024;
var MAX_TOKEN_OUTPUT_BYTES = 16 * 1024;
var READ_TIMEOUT_MS = 3e4;
var AUTHORIZED_TIMEOUT_MS = 18e4;
var SINK_TIMEOUT_MS = 3e4;
var MAX_ACCOUNTS = 50;
var MAX_VAULTS = 1e3;
var MAX_PROVIDER_ID_LENGTH = 256;
var MAX_NAME_LENGTH = 256;
var MAX_EMAIL_LENGTH = 320;
var MAX_URL_LENGTH = 2048;
var MAX_CONSUMER_REFERENCE_LENGTH = 256;
var MAX_EXPIRATION_SECONDS = 365 * 24 * 60 * 60;
var MIN_EXPIRATION_SECONDS = 60;
function parseVersion(version) {
  if (!/^\d+\.\d+\.\d+$/.test(version)) return null;
  const parsed = version.split(".").map((part) => Number.parseInt(part, 10));
  return parsed.every((part) => Number.isSafeInteger(part)) ? parsed : null;
}
function versionAtLeast(version, minimum) {
  for (let index = 0; index < minimum.length; index += 1) {
    const have = version[index] ?? 0;
    const want = minimum[index] ?? 0;
    if (have > want) return true;
    if (have < want) return false;
  }
  return true;
}
function isSupportedCandidate(candidate) {
  const version = parseVersion(candidate.version);
  return version != null && versionAtLeast(version, MINIMUM_SUPPORTED_VERSION);
}
function selectSupportedCandidate(inspection) {
  const readyCandidates = inspection.candidates.filter(
    (candidate) => candidate.state === "ready"
  );
  if (inspection.selected != null && !readyCandidates.some((candidate) => candidate.path === inspection.selected?.path)) {
    readyCandidates.unshift(inspection.selected);
  }
  return readyCandidates.find(
    (candidate) => candidate.source === "system" && isSupportedCandidate(candidate)
  ) ?? readyCandidates.find(
    (candidate) => candidate.source === "managed" && isSupportedCandidate(candidate)
  ) ?? null;
}
function isRecord(value) {
  return typeof value === "object" && value != null && !Array.isArray(value);
}
function providerIdentifier(value, field) {
  if (typeof value !== "string" || !/^[A-Za-z0-9_.-]+$/.test(value) || value.length > MAX_PROVIDER_ID_LENGTH) {
    throw new OnePasswordProvisioningError("invalid-input", `The ${field} is invalid.`);
  }
  return value;
}
function boundedName(value, field) {
  const name = typeof value === "string" ? value.trim() : "";
  if (name.length === 0 || name.length > MAX_NAME_LENGTH || name.startsWith("-") || /[\u0000-\u001f\u007f]/.test(name)) {
    throw new OnePasswordProvisioningError("invalid-input", `The ${field} is invalid.`);
  }
  return name;
}
function boundedMetadata(value, maximum) {
  if (typeof value !== "string") return null;
  const bounded = value.trim();
  return bounded.length > 0 && bounded.length <= maximum ? bounded : null;
}
function safeAccountUrl(value) {
  const raw = boundedMetadata(value, MAX_URL_LENGTH);
  if (raw == null) return null;
  try {
    const hasScheme = /^[A-Za-z][A-Za-z0-9+.-]*:/.test(raw);
    const url = new URL(hasScheme ? raw : `https://${raw}`);
    return url.protocol === "https:" && url.hostname !== "" && url.username === "" && url.password === "" ? url.toString() : null;
  } catch {
    return null;
  }
}
function parseAccounts(value) {
  if (!Array.isArray(value) || value.length > MAX_ACCOUNTS) {
    throw new OnePasswordProvisioningError(
      "invalid-output",
      "1Password returned an invalid account list."
    );
  }
  const accounts = [];
  const seen = /* @__PURE__ */ new Set();
  for (const entry of value) {
    if (!isRecord(entry)) {
      throw new OnePasswordProvisioningError(
        "invalid-output",
        "1Password returned an invalid account list."
      );
    }
    const accountUuid = boundedMetadata(entry.account_uuid, MAX_PROVIDER_ID_LENGTH);
    const email = boundedMetadata(entry.email, MAX_EMAIL_LENGTH);
    const url = safeAccountUrl(entry.url);
    if (accountUuid == null || !/^[A-Za-z0-9_.-]+$/.test(accountUuid) || email == null || url == null || seen.has(accountUuid)) {
      throw new OnePasswordProvisioningError(
        "invalid-output",
        "1Password returned an invalid account list."
      );
    }
    seen.add(accountUuid);
    accounts.push({ accountUuid, email, url });
  }
  return accounts;
}
function parseVaults(value) {
  if (!Array.isArray(value) || value.length > MAX_VAULTS) {
    throw new OnePasswordProvisioningError(
      "invalid-output",
      "1Password returned an invalid vault list."
    );
  }
  const vaults = [];
  const seen = /* @__PURE__ */ new Set();
  for (const entry of value) {
    if (!isRecord(entry)) {
      throw new OnePasswordProvisioningError(
        "invalid-output",
        "1Password returned an invalid vault list."
      );
    }
    const vaultId = boundedMetadata(entry.id, MAX_PROVIDER_ID_LENGTH);
    const vaultName = boundedMetadata(entry.name, MAX_NAME_LENGTH);
    if (vaultId == null || !/^[A-Za-z0-9_.-]+$/.test(vaultId) || vaultName == null || seen.has(vaultId)) {
      throw new OnePasswordProvisioningError(
        "invalid-output",
        "1Password returned an invalid vault list."
      );
    }
    seen.add(vaultId);
    vaults.push({ vaultId, vaultName });
  }
  return vaults;
}
function parseCreatedVault(value) {
  if (!isRecord(value)) {
    throw new OnePasswordProvisioningError(
      "invalid-output",
      "1Password did not return the created vault."
    );
  }
  const vaultId = boundedMetadata(value.id, MAX_PROVIDER_ID_LENGTH);
  const vaultName = boundedMetadata(value.name, MAX_NAME_LENGTH);
  if (vaultId == null || !/^[A-Za-z0-9_.-]+$/.test(vaultId) || vaultName == null) {
    throw new OnePasswordProvisioningError(
      "invalid-output",
      "1Password did not return the created vault."
    );
  }
  return { vaultId, vaultName };
}
function expirationSeconds(value) {
  if (typeof value !== "number" || !Number.isSafeInteger(value) || value < MIN_EXPIRATION_SECONDS || value > MAX_EXPIRATION_SECONDS) {
    throw new OnePasswordProvisioningError(
      "invalid-input",
      "The provisioning policy returned an invalid expiration duration."
    );
  }
  return value;
}
function validToken(stdout) {
  const token = stdout.trim();
  if (token.length === 0 || token.length > MAX_TOKEN_OUTPUT_BYTES || !/^ops_[A-Za-z0-9_-]+$/.test(token)) {
    throw new OnePasswordProvisioningError(
      "invalid-output",
      "1Password did not return a valid service-account credential."
    );
  }
  return token;
}
var OnePasswordDesktopProvisioningBridge = class {
  runtime;
  sink;
  executor;
  prepareManagedCli;
  mutationInProgress = false;
  deliveryIndeterminate = false;
  constructor(options) {
    this.runtime = options.runtime;
    this.sink = options.sink ?? unavailableOnePasswordProvisioningSink;
    this.executor = options.executor ?? createOnePasswordOpExecutor();
    this.prepareManagedCli = options.prepareManagedCli ?? true;
  }
  async inspectReadiness(signal) {
    const inspection = await this.runtime.inspect(signal).catch((error) => {
      throw classifyOnePasswordRuntimeFailure(error);
    });
    if (!inspection.platformSupported) return { state: "unsupported-platform" };
    const selected = selectSupportedCandidate(inspection);
    if (selected != null) {
      return {
        state: "ready",
        source: selected.source,
        path: selected.path,
        version: selected.version
      };
    }
    const unsupported = inspection.selected;
    if (unsupported == null) return { state: "missing-cli" };
    return {
      state: "unsupported-version",
      version: unsupported.version
    };
  }
  async listAccounts(signal) {
    return parseAccounts(
      await this.runJson(["account", "list", "--format=json"], READ_TIMEOUT_MS, signal)
    );
  }
  async listVaults(request, signal) {
    const accountUuid = providerIdentifier(request.accountUuid, "1Password account identifier");
    return parseVaults(
      await this.runJson(
        ["vault", "list", "--account", accountUuid, "--format=json"],
        READ_TIMEOUT_MS,
        signal
      )
    );
  }
  async findVault(request, signal) {
    const wanted = boundedName(request.vaultName, "vault name");
    const matches = (await this.listVaults(request, signal)).filter(
      (vault) => vault.vaultName === wanted
    );
    if (matches.length > 1) {
      throw new OnePasswordProvisioningError(
        "conflict",
        "More than one 1Password vault has the requested name."
      );
    }
    return matches[0] ?? null;
  }
  async createVault(request, signal) {
    this.assertSinkAvailable();
    const accountUuid = providerIdentifier(request.accountUuid, "1Password account identifier");
    const vaultName = boundedName(request.vaultName, "vault name");
    return await this.runMutation(signal, async (mutationSignal) => {
      return parseCreatedVault(
        await this.runJson(
          ["vault", "create", vaultName, "--account", accountUuid, "--format=json"],
          AUTHORIZED_TIMEOUT_MS,
          mutationSignal
        )
      );
    });
  }
  async mintAndDeliver(request, signal) {
    this.assertSinkAvailable();
    const accountUuid = providerIdentifier(request.accountUuid, "1Password account identifier");
    const vaultId = providerIdentifier(request.vaultId, "1Password vault identifier");
    const serviceAccountName = boundedName(request.serviceAccountName, "service-account name");
    const expiresInSeconds = expirationSeconds(request.expiresInSeconds);
    return await this.runMutation(signal, async (mutationSignal) => {
      const account = (await this.listAccounts(mutationSignal)).find(
        (candidate) => candidate.accountUuid === accountUuid
      );
      if (account == null) {
        throw new OnePasswordProvisioningError(
          "invalid-input",
          "The selected 1Password account is unavailable."
        );
      }
      const vault = (await this.listVaults({ accountUuid }, mutationSignal)).find(
        (candidate) => candidate.vaultId === vaultId
      );
      if (vault == null) {
        throw new OnePasswordProvisioningError(
          "permission",
          "The selected 1Password vault is unavailable to this account."
        );
      }
      const result = await this.runOp(
        [
          "service-account",
          "create",
          serviceAccountName,
          "--account",
          accountUuid,
          "--vault",
          `${vaultId}:read_items`,
          "--expires-in",
          `${expiresInSeconds}s`,
          "--raw"
        ],
        AUTHORIZED_TIMEOUT_MS,
        MAX_TOKEN_OUTPUT_BYTES,
        mutationSignal
      );
      const token = validToken(result.stdout);
      const sinkController = new AbortController();
      const deadlineController = new AbortController();
      let receipt;
      try {
        const sinkPromise = this.sink.accept(
          {
            accountUuid,
            accountUrl: account.url,
            vaultId,
            vaultName: vault.vaultName,
            serviceAccountName,
            expiresInSeconds,
            token
          },
          sinkController.signal
        );
        const deadlinePromise = delay(SINK_TIMEOUT_MS, deadlineController.signal).then(async () => {
          if (deadlineController.signal.aborted) return await sinkPromise;
          sinkController.abort(new DOMException("Provisioning sink timed out", "TimeoutError"));
          throw new DOMException("Provisioning sink timed out", "TimeoutError");
        });
        receipt = await Promise.race([sinkPromise, deadlinePromise]);
      } catch {
        this.deliveryIndeterminate = true;
        throw new OnePasswordProvisioningError(
          "delivery-indeterminate",
          "The credential delivery outcome is unknown and must be reconciled before provisioning again."
        );
      } finally {
        deadlineController.abort();
      }
      const consumerReference = isRecord(receipt) ? boundedMetadata(receipt.consumerReference, MAX_CONSUMER_REFERENCE_LENGTH) : null;
      if (consumerReference == null) {
        this.deliveryIndeterminate = true;
        throw new OnePasswordProvisioningError(
          "delivery-indeterminate",
          "The credential delivery outcome is unknown and must be reconciled before provisioning again."
        );
      }
      return { consumerReference, expiresInSeconds };
    });
  }
  assertSinkAvailable() {
    if (this.sink.availability !== "available") {
      throw new OnePasswordProvisioningError(
        "sink-unavailable",
        "1Password provisioning is unavailable until a credential consumer is configured."
      );
    }
  }
  async runMutation(callerSignal, operation) {
    if (this.deliveryIndeterminate) {
      throw new OnePasswordProvisioningError(
        "delivery-indeterminate",
        "The previous credential delivery must be reconciled before provisioning again."
      );
    }
    if (this.mutationInProgress) {
      throw new OnePasswordProvisioningError(
        "busy",
        "A 1Password provisioning operation is already running."
      );
    }
    this.mutationInProgress = true;
    try {
      if (callerSignal.aborted) {
        throw new OnePasswordProvisioningError(
          "cancelled",
          "The 1Password operation was canceled."
        );
      }
      return await operation(callerSignal);
    } finally {
      this.mutationInProgress = false;
    }
  }
  async runJson(args, timeoutMs, signal) {
    const result = await this.runOp(args, timeoutMs, MAX_JSON_OUTPUT_BYTES, signal);
    try {
      const parsed = JSON.parse(result.stdout);
      return parsed;
    } catch {
      throw new OnePasswordProvisioningError(
        "invalid-output",
        "1Password returned malformed JSON."
      );
    }
  }
  async runOp(args, timeoutMs, maxBufferBytes, signal) {
    const opPath = await this.resolveSupportedPath(signal);
    let launcherPath;
    try {
      launcherPath = await this.runtime.resolveVerifiedLauncherPath(signal);
    } catch (error) {
      throw classifyOnePasswordRuntimeFailure(error);
    }
    try {
      return await this.executor(launcherPath, [opPath, ...args], {
        signal,
        timeoutMs,
        maxBufferBytes,
        env: scrubbedOnePasswordEnvironment()
      });
    } catch (error) {
      throw classifyOnePasswordProcessFailure(error);
    }
  }
  async resolveSupportedPath(signal) {
    let readiness = await this.inspectReadiness(signal);
    if (readiness.state === "ready") return readiness.path;
    if ((readiness.state === "missing-cli" || readiness.state === "unsupported-version") && this.prepareManagedCli && !signal.aborted) {
      try {
        await this.runtime.prepareManaged(signal);
      } catch (error) {
        throw classifyOnePasswordRuntimeFailure(error);
      }
      readiness = await this.inspectReadiness(signal);
      if (readiness.state === "ready") return readiness.path;
    }
    if (readiness.state === "unsupported-platform") {
      throw new OnePasswordProvisioningError(
        "unsupported-platform",
        "1Password desktop provisioning is supported on macOS only."
      );
    }
    if (readiness.state === "unsupported-version") {
      throw new OnePasswordProvisioningError(
        "unsupported-version",
        "The detected 1Password CLI does not support expiring service accounts."
      );
    }
    throw new OnePasswordProvisioningError("missing-cli", "No verified 1Password CLI is ready.");
  }
};

// src/electron-main/onepassword/onepassword-cli-dev-controls.ts
var DEFAULT_VAULT_NAME = "Shared with Sand";
var SYNTHETIC_TOKEN = "ops_SYNTHETIC_DEV_ONLY_TOKEN_DO_NOT_USE";
function unavailable(detail) {
  return {
    platformSupported: process.platform === "darwin",
    selected: null,
    candidates: [],
    detail
  };
}
function isAbortError(error) {
  if (error instanceof DOMException) return error.name === "AbortError";
  if (!(error instanceof Error)) return false;
  return error.name === "AbortError" || "code" in error && error.code === "ABORT_ERR";
}
function failedCheck(action, error) {
  const code = error instanceof OnePasswordProvisioningError ? ` (${error.code})` : "";
  return {
    isOk: false,
    action,
    summary: `1Password ${action} check failed safely${code}`,
    accountCount: 0,
    vaultCount: 0,
    foundDefaultVault: false
  };
}
async function runSyntheticOnePasswordProvisioningExercise() {
  let vaultCreated = false;
  let sinkAccepted = false;
  let environmentWasScrubbed = true;
  const runtime = {
    async inspect() {
      return {
        platformSupported: true,
        selected: {
          source: "managed",
          path: "/synthetic/op",
          version: "2.35.0",
          state: "ready",
          signature: "verified"
        },
        candidates: [],
        detail: "Synthetic CLI ready"
      };
    },
    async prepareManaged() {
      return await this.inspect();
    },
    async resolveVerifiedLauncherPath() {
      return "/synthetic/sand-op-launcher";
    }
  };
  const executor = async (_file, args, options) => {
    environmentWasScrubbed &&= options.env.OP_SERVICE_ACCOUNT_TOKEN == null && !Object.keys(options.env).some(
      (key) => key.startsWith("OP_SESSION") || key.startsWith("OP_CONNECT")
    );
    const command = args.slice(1);
    if (command[0] === "account") {
      return {
        stdout: JSON.stringify([
          {
            account_uuid: "synthetic-account",
            email: "synthetic@example.invalid",
            url: "https://synthetic.1password.example"
          }
        ]),
        stderr: ""
      };
    }
    if (command[0] === "vault" && command[1] === "list") {
      return {
        stdout: vaultCreated ? JSON.stringify([{ id: "synthetic-vault", name: DEFAULT_VAULT_NAME }]) : "[]",
        stderr: ""
      };
    }
    if (command[0] === "vault" && command[1] === "create") {
      vaultCreated = true;
      return {
        stdout: JSON.stringify({
          id: "synthetic-vault",
          name: DEFAULT_VAULT_NAME
        }),
        stderr: ""
      };
    }
    if (command[0] === "service-account") {
      return { stdout: SYNTHETIC_TOKEN, stderr: "" };
    }
    invariant(false, "Unexpected synthetic 1Password command.");
  };
  const sink = {
    availability: "available",
    async accept(request) {
      sinkAccepted = request.token === SYNTHETIC_TOKEN;
      return { consumerReference: "synthetic-receipt" };
    }
  };
  try {
    const bridge = new OnePasswordDesktopProvisioningBridge({
      runtime,
      executor,
      sink,
      prepareManagedCli: false
    });
    const signal = new AbortController().signal;
    const accounts = await bridge.listAccounts(signal);
    const existing = await bridge.findVault(
      {
        accountUuid: accounts[0]?.accountUuid ?? "",
        vaultName: DEFAULT_VAULT_NAME
      },
      signal
    );
    const vault = existing ?? await bridge.createVault(
      {
        accountUuid: accounts[0]?.accountUuid ?? "",
        vaultName: DEFAULT_VAULT_NAME
      },
      signal
    );
    const receipt = await bridge.mintAndDeliver(
      {
        accountUuid: accounts[0]?.accountUuid ?? "",
        vaultId: vault.vaultId,
        serviceAccountName: "Sand synthetic service account",
        expiresInSeconds: 3600
      },
      signal
    );
    const publicResult = {
      accountCount: accounts.length,
      vaultCount: 1,
      foundDefaultVault: existing != null,
      consumerReference: receipt.consumerReference
    };
    const tokenContained = !JSON.stringify(publicResult).includes(SYNTHETIC_TOKEN);
    return {
      isOk: sinkAccepted && environmentWasScrubbed && tokenContained,
      action: "synthetic-provisioning",
      summary: sinkAccepted && environmentWasScrubbed && tokenContained ? "Synthetic provisioning completed with token containment" : "Synthetic provisioning containment check failed",
      accountCount: publicResult.accountCount,
      vaultCount: publicResult.vaultCount,
      foundDefaultVault: publicResult.foundDefaultVault
    };
  } catch (error) {
    return failedCheck("synthetic-provisioning", error);
  }
}
function createOnePasswordCliDevController(options) {
  let runtime;
  let readBridge;
  let prepareController;
  const getRuntime = () => {
    return runtime ??= new SandOnePasswordCliRuntime({
      installRoot: import_node_path3.default.join(getSandRootDir(), "onepassword-cli"),
      launcherPath: import_node_path3.default.join(options.projectDir, "dist", "native", "sand-op-launcher"),
      launcherVerification: "development"
    });
  };
  const getReadBridge = () => {
    return readBridge ??= new OnePasswordDesktopProvisioningBridge({
      runtime: getRuntime(),
      sink: unavailableOnePasswordProvisioningSink,
      prepareManagedCli: false
    });
  };
  return {
    async inspect() {
      try {
        return await getRuntime().inspect(new AbortController().signal);
      } catch {
        return unavailable("1Password CLI inspection failed safely");
      }
    },
    async prepare() {
      if (prepareController != null) {
        return unavailable("Managed 1Password CLI preparation is already running");
      }
      const controller = new AbortController();
      prepareController = controller;
      try {
        return await getRuntime().prepareManaged(controller.signal);
      } catch (error) {
        return unavailable(
          isAbortError(error) ? "Managed 1Password CLI preparation canceled" : "Managed 1Password CLI preparation failed safely"
        );
      } finally {
        if (prepareController === controller) prepareController = void 0;
      }
    },
    cancel() {
      prepareController?.abort();
    },
    async listAccounts() {
      try {
        const accounts = await getReadBridge().listAccounts(new AbortController().signal);
        return {
          isOk: true,
          action: "accounts",
          summary: `${accounts.length} 1Password account${accounts.length === 1 ? "" : "s"} available`,
          accountCount: accounts.length,
          vaultCount: 0,
          foundDefaultVault: false
        };
      } catch (error) {
        return failedCheck("accounts", error);
      }
    },
    async listVaults() {
      try {
        const signal = new AbortController().signal;
        const accounts = await getReadBridge().listAccounts(signal);
        const first = accounts[0];
        if (first == null) {
          return {
            isOk: true,
            action: "vaults",
            summary: "No 1Password account is available",
            accountCount: 0,
            vaultCount: 0,
            foundDefaultVault: false
          };
        }
        const vaults = await getReadBridge().listVaults({ accountUuid: first.accountUuid }, signal);
        return {
          isOk: true,
          action: "vaults",
          summary: `${vaults.length} vault${vaults.length === 1 ? "" : "s"} available for the first account`,
          accountCount: accounts.length,
          vaultCount: vaults.length,
          foundDefaultVault: vaults.some((vault) => vault.vaultName === DEFAULT_VAULT_NAME)
        };
      } catch (error) {
        return failedCheck("vaults", error);
      }
    },
    async findDefaultVault() {
      try {
        const signal = new AbortController().signal;
        const accounts = await getReadBridge().listAccounts(signal);
        const first = accounts[0];
        if (first == null) {
          return {
            isOk: true,
            action: "find-vault",
            summary: "No 1Password account is available",
            accountCount: 0,
            vaultCount: 0,
            foundDefaultVault: false
          };
        }
        const found = await getReadBridge().findVault(
          {
            accountUuid: first.accountUuid,
            vaultName: DEFAULT_VAULT_NAME
          },
          signal
        );
        return {
          isOk: true,
          action: "find-vault",
          summary: found == null ? "The default Sand vault was not found" : "The default Sand vault is available",
          accountCount: accounts.length,
          vaultCount: found == null ? 0 : 1,
          foundDefaultVault: found != null
        };
      } catch (error) {
        return failedCheck("find-vault", error);
      }
    },
    async runSyntheticProvisioning() {
      return await runSyntheticOnePasswordProvisioningExercise();
    }
  };
}

// src/electron-main/dev/dev-attach-prod-box.ts
var import_node_fs2 = require("node:fs");
var import_node_os2 = require("node:os");
var import_node_path4 = require("node:path");
var ATTACH_PROD_BOX_PREFS_PATH = (0, import_node_path4.join)(
  (0, import_node_os2.homedir)(),
  ".cursor",
  "sand-dev",
  "attach-prod-box.json"
);
var DEFAULT_PREFS = {
  enabled: false,
  updatedAtMs: 0
};
function readAttachProdBoxPrefs() {
  try {
    const raw = (0, import_node_fs2.readFileSync)(ATTACH_PROD_BOX_PREFS_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed == null || typeof parsed !== "object" || !("enabled" in parsed) || typeof parsed.enabled !== "boolean") {
      return DEFAULT_PREFS;
    }
    const updatedAtMs = "updatedAtMs" in parsed && typeof parsed.updatedAtMs === "number" ? parsed.updatedAtMs : 0;
    return {
      enabled: parsed.enabled,
      updatedAtMs
    };
  } catch {
    return DEFAULT_PREFS;
  }
}
function writeAttachProdBoxPrefs(enabled) {
  const prefs = {
    enabled,
    updatedAtMs: Date.now()
  };
  (0, import_node_fs2.mkdirSync)((0, import_node_path4.dirname)(ATTACH_PROD_BOX_PREFS_PATH), { recursive: true });
  (0, import_node_fs2.writeFileSync)(ATTACH_PROD_BOX_PREFS_PATH, `${JSON.stringify(prefs, null, 2)}
`, "utf8");
  return prefs;
}
function resolveAttachProdBoxPreferred(env = process.env) {
  const raw = env.SAND_ATTACH_PROD_BOX?.trim();
  if (raw === "1") return true;
  if (raw === "0") return false;
  return readAttachProdBoxPrefs().enabled;
}
function isAttachProdBoxActive(env = process.env) {
  return env.SAND_ATTACH_PROD_BOX === "1";
}
function getAttachProdBoxStatus(env = process.env) {
  const prefs = readAttachProdBoxPrefs();
  return {
    preferred: resolveAttachProdBoxPreferred(env),
    active: isAttachProdBoxActive(env),
    prefsPath: ATTACH_PROD_BOX_PREFS_PATH,
    updatedAtMs: prefs.updatedAtMs
  };
}

// src/electron-main/dev/dev-controls-edge.ts
function createDevControlsTrust() {
  return {
    // The panel app opens exactly one window; authorize by webContents identity.
    devControlsPanel: {
      kind: "require",
      test: (sender) => sender.isDevControlsPanel,
      denial: "The dev-controls edge is only accessible from the Dev Controls panel window."
    }
  };
}
var family = edgeFamily();
function createDevControlsHandlers(deps) {
  return {
    ...family("devControlsPanel", {
      restartElectron: () => deps.postControl("/restart"),
      reloadWindow: () => deps.postControl("/reload"),
      restartOnboarding: () => deps.postControl("/restart-onboarding"),
      skipOnboarding: () => deps.postControl("/skip-onboarding"),
      themeStatus: () => deps.fetchTheme(""),
      setThemePreference: ({ preference }) => deps.fetchTheme(`?preference=${encodeURIComponent(preference)}`),
      setWidgetGallery: ({ isOn }) => deps.postControl(`/widget-gallery?on=${isOn === true ? "1" : "0"}`),
      gatewayOfflineStatus: () => deps.fetchGatewayOffline(""),
      setGatewayOffline: ({ induced }) => deps.fetchGatewayOffline(`?induced=${induced === true ? "1" : "0"}`),
      onePasswordCliStatus: () => deps.onePasswordCli.inspect(),
      prepareOnePasswordCli: () => deps.onePasswordCli.prepare(),
      cancelOnePasswordCliPrepare: () => {
        deps.onePasswordCli.cancel();
      },
      onePasswordAccounts: () => deps.onePasswordCli.listAccounts(),
      onePasswordVaults: () => deps.onePasswordCli.listVaults(),
      onePasswordFindVault: () => deps.onePasswordCli.findDefaultVault(),
      onePasswordSyntheticProvisioning: () => deps.onePasswordCli.runSyntheticProvisioning(),
      attachProdBoxStatus: () => deps.getAttachProdBoxStatus(),
      setAttachProdBoxEnabled: async ({ enabled, isRestartMainApp }) => {
        deps.writeAttachProdBoxPrefs(enabled === true);
        const status = deps.getAttachProdBoxStatus();
        if (isRestartMainApp !== false) {
          await deps.postControl("/restart");
        }
        return status;
      },
      boxStatus: () => deps.collectBoxStatus(),
      boxHealth: () => deps.collectBoxHealth(),
      upgradeHost: () => deps.runDevBoxScript("sync"),
      pokeHostUpgrade: () => deps.pokeHostUpgrade(),
      rebuildBox: async () => {
        await deps.postControl("/box-rebuild-start");
        return await deps.runDevBoxScript("rebuild");
      },
      tailLogs: () => deps.tailBoxLogs(),
      startBox: () => deps.runDevBoxScript("up"),
      teardownBox: () => deps.runDevBoxScript("down"),
      nukeBox: () => deps.nukeBox(),
      openDesktop: () => deps.openBoxDesktop(),
      boxStoreStatus: () => deps.collectBoxStoreStatus(),
      boxStoreSnapshotNow: () => deps.snapshotBoxStoreNow(),
      boxStoreLogs: () => deps.boxStoreLogs(),
      boxStoreRecreateFresh: () => deps.runDevBoxScript("recreate-fresh"),
      boxStoreClear: () => deps.runDevBoxScript("clear-store")
    })
  };
}

// src/electron-main/dev/dev-controls-gate.ts
function isDevControlsEnabled(options) {
  return !options.isPackaged;
}
var DEFAULT_DEV_CONTROL_PORT = 62150;
function resolveDevControlPort(env = process.env) {
  const port = Number(env.SAND_DEV_CONTROL_PORT);
  return Number.isInteger(port) && port > 0 && port <= 65535 ? port : DEFAULT_DEV_CONTROL_PORT;
}

// src/shared/gateway-wire.ts
var GATEWAY_API_PREFIX = "/api";

// src/electron-main/dev/dev-host-upgrade-poke.ts
var POKE_TIMEOUT_MS = 3e4;
function formatHostUpgradePokeOutcome(result) {
  const version = typeof result.version === "string" ? result.version : "";
  const reason = typeof result.reason === "string" ? result.reason : "";
  if (result.started === true) {
    return {
      isOk: true,
      output: [
        "outcome: staged (real updateHostNow \u2014 fetch + stage OK)",
        version.length > 0 ? `to_version: ${version}` : void 0,
        "The supervisor hot-swaps the bundle at its next idle tick (forced) and emits sand.host.upgrade @phase:swap. Watch Box logs for the swap outcome."
      ].filter((line) => line != null).join("\n")
    };
  }
  if (reason === "already-latest") {
    return {
      isOk: true,
      output: `outcome: no-op \u2014 host already on latest${version.length > 0 ? ` (${version})` : ""}. Nothing to fetch/stage.`
    };
  }
  return {
    isOk: false,
    output: [
      "outcome: not started",
      `reason: ${reason.length > 0 ? reason : "(no reason returned)"}`
    ].join("\n")
  };
}
async function pokeHostUpgrade(deps) {
  const fetchFn = deps.fetchFn ?? fetch;
  const now = deps.now ?? Date.now;
  const startedAt = now();
  const elapsedMs = () => now() - startedAt;
  if (deps.token == null || deps.token.length === 0) {
    return {
      isOk: false,
      exitCode: null,
      output: "No gateway token found (is the box up?).",
      durationMs: elapsedMs()
    };
  }
  const pokeDeadline = createDeadlinePolicy2({
    name: "dev-host-upgrade-poke",
    timeoutMs: deps.timeoutMs ?? POKE_TIMEOUT_MS
  });
  try {
    return await pokeDeadline.run(async (signal) => {
      const response = await fetchFn(`${deps.gatewayBaseUrl}${GATEWAY_API_PREFIX}/updateHostNow`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${deps.token}`,
          "Content-Type": "application/json"
        },
        // `force` escalates past the supervisor's idle-defer window (graceful
        // interrupt -> apply -> resume), matching the admin poke's default;
        // `includeErrorDetail` is the DEV-ONLY raw-error opt-in.
        body: JSON.stringify({ force: true, includeErrorDetail: true }),
        signal
      });
      if (!response.ok) {
        const detail = await response.text().catch(() => "");
        return {
          isOk: false,
          exitCode: response.status,
          output: `updateHostNow HTTP ${response.status}${detail.length > 0 ? `
${detail}` : ""}`,
          durationMs: elapsedMs()
        };
      }
      const body = await response.json();
      const outcome = formatHostUpgradePokeOutcome(body);
      return {
        isOk: outcome.isOk,
        // A semantic failure (HTTP 200 but started:false, e.g. a @phase:fetch
        // failure) must not report `exit 0` in the OUTPUT footer — map it to a
        // non-zero code like the neighboring snapshot poke maps HTTP failures.
        exitCode: outcome.isOk ? 0 : 1,
        output: outcome.output,
        durationMs: elapsedMs()
      };
    });
  } catch (error) {
    return {
      isOk: false,
      exitCode: null,
      output: `updateHostNow request failed: ${String(error)}`,
      durationMs: elapsedMs()
    };
  }
}

// src/electron-main/dev/dev-controls-window.ts
var DEFAULT_CONTAINER_NAME = "sand-dev-box";
var DEFAULT_GATEWAY_URL = "http://127.0.0.1:1340";
var NOVNC_PORT = 6080;
var GATEWAY_PROBE_TIMEOUT_MS = 2e3;
var LOG_TAIL_LINES = 200;
var devControlsWindow;
function sandProjectDir() {
  return import_node_path5.default.resolve(__dirname, "..", "..");
}
var onePasswordCliDevController = createOnePasswordCliDevController({
  projectDir: sandProjectDir()
});
function devBoxScriptPath() {
  return import_node_path5.default.join(sandProjectDir(), "scripts", "dev-box-docker.mjs");
}
function containerName() {
  return process.env.SAND_DEV_BOX_CONTAINER ?? DEFAULT_CONTAINER_NAME;
}
function gatewayUrl() {
  const fromEnv = process.env.SAND_HOST_GATEWAY_URL?.trim();
  return fromEnv != null && fromEnv.length > 0 ? fromEnv : DEFAULT_GATEWAY_URL;
}
async function execCapture(command, args, options = {}) {
  const startedAt = Date.now();
  return await new Promise((resolve2) => {
    const child = (0, import_node_child_process3.spawn)(command, [...args], {
      cwd: sandProjectDir(),
      env: options.env ?? process.env,
      stdio: ["ignore", "pipe", "pipe"]
    });
    let output = "";
    const append = (chunk) => {
      output += chunk.toString();
      if (output.length > 2e5) {
        output = output.slice(output.length - 2e5);
      }
    };
    child.stdout?.on("data", append);
    child.stderr?.on("data", append);
    child.on("error", (error) => {
      resolve2({
        isOk: false,
        exitCode: null,
        output: `${output}
${String(error)}`.trim(),
        durationMs: Date.now() - startedAt
      });
    });
    child.on("close", (code) => {
      resolve2({
        isOk: code === 0,
        exitCode: code,
        output: output.trim(),
        durationMs: Date.now() - startedAt
      });
    });
  });
}
function devScriptEnv() {
  return { ...process.env, ELECTRON_RUN_AS_NODE: "1" };
}
async function runDevBoxScript(subcommand, extraEnv = {}) {
  return await execCapture(process.execPath, [devBoxScriptPath(), subcommand], {
    env: { ...devScriptEnv(), ...extraEnv }
  });
}
async function isContainerRunning() {
  const result = await execCapture("docker", [
    "inspect",
    "-f",
    "{{.State.Running}}",
    containerName()
  ]);
  return result.isOk && result.output.trim() === "true";
}
var gatewayProbeDeadline = createDeadlinePolicy2({
  name: "dev-controls-gateway-probe",
  timeoutMs: GATEWAY_PROBE_TIMEOUT_MS
});
async function probeGateway() {
  const startedAt = Date.now();
  try {
    return await gatewayProbeDeadline.run(async (signal) => {
      const response = await fetch(`${gatewayUrl()}/health`, { signal });
      const latencyMs = Date.now() - startedAt;
      if (!response.ok) {
        return { isReachable: false, isBusy: false, latencyMs };
      }
      let isBusy = false;
      try {
        const body = await response.json();
        isBusy = body.isBusy === true;
      } catch (error) {
        reportDesktopEdgeFailure("dev-controls", "health-body", error);
      }
      return { isReachable: true, isBusy, latencyMs };
    });
  } catch {
    return { isReachable: false, isBusy: false, latencyMs: null };
  }
}
async function collectBoxStatus() {
  const [isRunning, gateway] = await Promise.all([isContainerRunning(), probeGateway()]);
  let detail;
  if (!isRunning) {
    detail = "Container not running";
  } else if (!gateway.isReachable) {
    detail = "Container up, gateway not reachable yet";
  } else {
    detail = `Gateway healthy${gateway.isBusy ? " (host busy)" : ""}`;
  }
  return {
    containerName: containerName(),
    isContainerRunning: isRunning,
    gatewayUrl: gatewayUrl(),
    isGatewayReachable: gateway.isReachable,
    isHostBusy: gateway.isBusy,
    latencyMs: gateway.latencyMs,
    detail
  };
}
function parseBoxDoctorOutput(raw) {
  const checks = [];
  let summary = "";
  for (const line of raw.split("\n")) {
    const checkMatch = /^\[box-doctor\]\s+(PASS|FAIL)\s+([^:]+):\s*(.*)$/.exec(line.trim());
    if (checkMatch != null) {
      checks.push({
        isPass: checkMatch[1] === "PASS",
        name: checkMatch[2].trim(),
        detail: checkMatch[3].trim()
      });
      continue;
    }
    const summaryMatch = /^\[box-doctor\]\s+SUMMARY:\s*(.*)$/.exec(line.trim());
    if (summaryMatch != null) {
      summary = summaryMatch[1].trim();
    }
  }
  return {
    isOk: checks.length > 0 && checks.every((check) => check.isPass),
    checks,
    summary,
    raw
  };
}
async function collectBoxHealth() {
  if (!await isContainerRunning()) {
    return {
      isOk: false,
      checks: [],
      summary: `Container ${containerName()} is not running`,
      raw: ""
    };
  }
  const result = await execCapture("docker", ["exec", containerName(), "box-doctor"]);
  const health = parseBoxDoctorOutput(result.output);
  if (health.checks.length > 0) return health;
  return {
    isOk: false,
    checks: [],
    summary: result.output.length > 0 ? "box-doctor produced no checks" : "box-doctor failed",
    raw: result.output
  };
}
function devBoxRootHost() {
  return import_node_path5.default.join(getSandRootDir(), "dev-box");
}
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const units = ["KB", "MB", "GB"];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  return `${value.toFixed(1)} ${units[unit]}`;
}
async function collectBoxStoreStatus() {
  const root = devBoxRootHost();
  let storeId = null;
  try {
    storeId = (await (0, import_promises.readFile)(import_node_path5.default.join(root, "box-store-id"), "utf8")).trim() || null;
  } catch {
    storeId = null;
  }
  let manifestEntries = 0;
  let totalBytes = 0;
  let lastSnapshotMsAgo = null;
  if (storeId != null) {
    try {
      const parsed = JSON.parse(
        await (0, import_promises.readFile)(import_node_path5.default.join(root, "box-store", storeId, "manifest.json"), "utf8")
      );
      const entries = parsed.entries ?? {};
      manifestEntries = Object.keys(entries).length;
      for (const entry of Object.values(entries)) {
        if (typeof entry.size === "number" && entry.size > 0) {
          totalBytes += entry.size;
        }
      }
      if (typeof parsed.updatedAtMs === "number" && parsed.updatedAtMs > 0) {
        lastSnapshotMsAgo = Math.max(0, Date.now() - parsed.updatedAtMs);
      }
    } catch (error) {
      reportDesktopEdgeFailure("dev-controls", "snapshot-manifest", error);
    }
  }
  const copyInOutcome = await readCopyInOutcome();
  let detail;
  if (storeId == null) {
    detail = "Store not configured (run dev:box)";
  } else if (lastSnapshotMsAgo == null) {
    detail = "No snapshot yet";
  } else {
    detail = `${manifestEntries} files, ${formatBytes(totalBytes)}`;
  }
  return {
    isStoreEnabled: storeId != null,
    lastSnapshotMsAgo,
    manifestEntries,
    totalBytes,
    copyInOutcome,
    detail
  };
}
async function readCopyInOutcome() {
  if (!await isContainerRunning()) return "unknown";
  const result = await execCapture("docker", [
    "exec",
    containerName(),
    "sh",
    "-c",
    "cat /tmp/sand-copy-in.log 2>/dev/null || true"
  ]);
  const matches = [...result.output.matchAll(/\[box-copy-in\] result outcome=(\S+)/g)];
  return matches.length > 0 ? matches[matches.length - 1][1] : "none";
}
async function readGatewayToken() {
  const fromEnv = process.env.SAND_HOST_GATEWAY_TOKEN?.trim();
  if (fromEnv != null && fromEnv.length > 0) return fromEnv;
  try {
    const parsed = JSON.parse(
      await (0, import_promises.readFile)(import_node_path5.default.join(devBoxRootHost(), "gateway.json"), "utf8")
    );
    return parsed.gatewayToken ?? null;
  } catch {
    return null;
  }
}
async function snapshotBoxStoreNow() {
  const startedAt = Date.now();
  const token = await readGatewayToken();
  if (token == null) {
    return {
      isOk: false,
      exitCode: null,
      output: "No gateway token found (is the box up?).",
      durationMs: Date.now() - startedAt
    };
  }
  try {
    const response = await fetch(`${gatewayUrl()}/api/snapshotBoxStoreNow`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ includeIdleOnly: false })
    });
    const text = await response.text();
    return {
      isOk: response.ok,
      exitCode: response.ok ? 0 : response.status,
      output: text.length > 0 ? text : `HTTP ${response.status}`,
      durationMs: Date.now() - startedAt
    };
  } catch (error) {
    return {
      isOk: false,
      exitCode: null,
      output: String(error),
      durationMs: Date.now() - startedAt
    };
  }
}
async function postControl(pathname) {
  try {
    await fetch(`http://127.0.0.1:${resolveDevControlPort()}${pathname}`, {
      method: "POST"
    });
  } catch (error) {
    reportDesktopEdgeFailure("dev-controls", "control-post", error);
  }
}
var SandDevThemeControlError = class extends Error {
};
async function fetchTheme(search) {
  const response = await fetch(`http://127.0.0.1:${resolveDevControlPort()}/theme${search}`, {
    method: search.length === 0 ? "GET" : "POST"
  });
  const body = await response.json();
  if (!response.ok || !isSandThemeState(body)) {
    throw new SandDevThemeControlError(`theme control failed: HTTP ${response.status}`);
  }
  return body;
}
var SandDevGatewayOfflineControlError = class extends Error {
};
async function fetchGatewayOffline(search) {
  const response = await fetch(
    `http://127.0.0.1:${resolveDevControlPort()}/gateway-offline${search}`,
    { method: search.length === 0 ? "GET" : "POST" }
  );
  const body = await response.json();
  if (!response.ok || typeof body.induced !== "boolean") {
    throw new SandDevGatewayOfflineControlError(
      typeof body.error === "string" ? body.error : `gateway-offline control failed: HTTP ${response.status}`
    );
  }
  return { induced: body.induced };
}
async function tailBoxLogs() {
  if (!await isContainerRunning()) {
    return {
      isOk: false,
      exitCode: null,
      output: `Container ${containerName()} is not running.`,
      durationMs: 0
    };
  }
  return await execCapture("docker", [
    "exec",
    containerName(),
    "sh",
    "-c",
    // The host's stdout rides its own /tmp/sand-host.log (split out by the
    // supervisor); show both so the in-box host + supervisor are together.
    `touch /tmp/sand-supervisor.log /tmp/sand-host.log; tail -n ${LOG_TAIL_LINES} /tmp/sand-supervisor.log /tmp/sand-host.log`
  ]);
}
async function readBoxStoreLogs() {
  if (!await isContainerRunning()) {
    return {
      isOk: false,
      exitCode: null,
      output: `Container ${containerName()} is not running.`,
      durationMs: 0
    };
  }
  return await execCapture("docker", [
    "exec",
    containerName(),
    "sh",
    "-c",
    `touch /tmp/sand-host.log /tmp/sand-copy-in.log; grep -hF -e '[box-store-sync]' -e '[box-copy-in]' /tmp/sand-host.log /tmp/sand-copy-in.log | tail -n ${LOG_TAIL_LINES}`
  ]);
}
async function nukeBox() {
  return await execCapture("bash", [import_node_path5.default.join(sandProjectDir(), "box", "nuke-sand-box.sh")]);
}
async function openBoxDesktop() {
  const url = new URL(gatewayUrl());
  url.port = String(NOVNC_PORT);
  url.pathname = "/vnc.html";
  await import_electron.shell.openExternal(url.toString());
}
function isDevControlsPanelSender(sender) {
  return devControlsWindow != null && !devControlsWindow.isDestroyed() && sender === devControlsWindow.webContents;
}
function devControlsEdgeTransport() {
  return {
    handle: (channel, run) => {
      import_electron.ipcMain.handle(
        channel,
        (event, payload) => run({ isDevControlsPanel: isDevControlsPanelSender(event.sender) }, payload)
      );
    },
    removeHandler: (channel) => {
      import_electron.ipcMain.removeHandler(channel);
    },
    broadcast: () => {
    }
  };
}
function serveDevControlsEdge() {
  serveEdge(devControlsRpcContract, DEV_CONTROLS_METHOD_TABLE, {
    transport: devControlsEdgeTransport(),
    trust: createDevControlsTrust(),
    handlers: createDevControlsHandlers({
      postControl,
      fetchTheme,
      fetchGatewayOffline,
      collectBoxStatus,
      collectBoxHealth,
      runDevBoxScript,
      // The REAL in-box host-upgrade poke (distinct from "Upgrade host", which is
      // the local dev-loop bundle sync): drives the same `/api/updateHostNow` gateway
      // command the backend admin "Update host" uses, so the in-box host genuinely
      // resolves + fetches the published bundle from S3 and stages it for the
      // supervisor swap. Like the snapshot-flush poke, it targets the LOCAL dev box via
      // the same loopback gateway descriptor (`gatewayUrl()` + `readGatewayToken()`);
      // the brokered "Attach prod box" path is not reached by the panel's gateway pokes
      // (the panel is a separate process without the main app's brokered connection /
      // pod-network token), and the host's raw-error gate refuses a prod box regardless.
      pokeHostUpgrade: async () => await pokeHostUpgrade({
        gatewayBaseUrl: gatewayUrl(),
        token: await readGatewayToken()
      }),
      tailBoxLogs,
      nukeBox,
      openBoxDesktop,
      collectBoxStoreStatus,
      snapshotBoxStoreNow,
      boxStoreLogs: readBoxStoreLogs,
      getAttachProdBoxStatus: () => getAttachProdBoxStatus(),
      writeAttachProdBoxPrefs: (enabled) => {
        writeAttachProdBoxPrefs(enabled);
      },
      onePasswordCli: onePasswordCliDevController
    })
  });
}
function openDevControlsWindow() {
  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl == null || devServerUrl.length === 0) return;
  if (devControlsWindow != null && !devControlsWindow.isDestroyed()) {
    devControlsWindow.focus();
    return;
  }
  const width = 780;
  const height = 600;
  const margin = 16;
  const { workArea } = import_electron.screen.getPrimaryDisplay();
  const window = new import_electron.BrowserWindow({
    width,
    height,
    minWidth: 660,
    minHeight: 460,
    x: workArea.x + workArea.width - width - margin,
    y: workArea.y + margin,
    title: "Grok Bot Dev Controls",
    resizable: true,
    minimizable: true,
    maximizable: true,
    fullscreenable: false,
    backgroundColor: "#0f1117",
    autoHideMenuBar: true,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      // The panel entry (electron-dev-controls/main.cts) bundles this module
      // and runs from dist/electron-dev-controls, so the panel preload
      // resolves from the sibling dist/electron-preload dir — the same shape
      // the main window uses for its preloads.
      preload: import_node_path5.default.join(__dirname, "..", "electron-preload", "preload-dev-controls.cjs"),
      sandbox: false
    }
  });
  window.setMenuBarVisibility(false);
  devControlsWindow = window;
  window.on("closed", () => {
    devControlsWindow = void 0;
  });
  const target = new URL(
    "src/electron-dev-controls/page/dev-controls.html",
    devServerUrl.endsWith("/") ? devServerUrl : `${devServerUrl}/`
  ).href;
  void window.loadURL(target);
}

// src/host/process-crash-guard.ts
function toError(value) {
  return value instanceof Error ? value : new Error(String(value));
}
function handleProcessCrash(options, kind, value) {
  const error = toError(value);
  console.error(`[${options.scope}] ${kind} (kept alive):`, error);
  try {
    options.onError?.(error, kind);
  } catch {
  }
}
function installProcessCrashGuards(options) {
  let reporter2 = options.onError;
  const report = (kind, value) => handleProcessCrash({ scope: options.scope, onError: reporter2 }, kind, value);
  process.on("uncaughtException", (value) => report("uncaughtException", value));
  process.on("unhandledRejection", (value) => report("unhandledRejection", value));
  return {
    setReporter: (onError) => {
      reporter2 = onError;
    }
  };
}

// src/electron-dev-controls/main.cts
installProcessCrashGuards({ scope: "sand-dev-controls" });
if (!isDevControlsEnabled({ isPackaged: import_electron2.app.isPackaged })) {
  import_electron2.app.quit();
} else {
  const isPrimaryInstance = import_electron2.app.requestSingleInstanceLock();
  if (!isPrimaryInstance) {
    import_electron2.app.quit();
  } else {
    import_electron2.app.on("second-instance", () => {
      openDevControlsWindow();
    });
    void import_electron2.app.whenReady().then(() => {
      serveDevControlsEdge();
      openDevControlsWindow();
    });
    import_electron2.app.on("window-all-closed", () => {
      import_electron2.app.quit();
    });
  }
}