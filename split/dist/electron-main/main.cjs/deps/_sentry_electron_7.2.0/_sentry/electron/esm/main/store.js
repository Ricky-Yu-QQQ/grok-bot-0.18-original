// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/store.js
function dateReviver(_2, value) {
  if (typeof value === "string" && dateFormat.test(value)) {
    return new Date(value);
  }
  return value;
}
var import_fs7, import_path12, dateFormat, Store, BufferedWriteStore;
var init_store = __esm({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/@sentry+electron@7.2.0/node_modules/@sentry/electron/esm/main/store.js"() {
    init_esm22();
    import_fs7 = require("fs");
    import_path12 = require("path");
    init_mutex();
    dateFormat = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.*\d{0,10}Z$/;
    Store = class {
      /**
       * Creates a new store.
       *
       * @param path A unique filename to store this data.
       * @param id A unique filename to store this data.
       * @param initial An initial value to initialize data with.
       */
      constructor(path19, id, initial) {
        this._lock = new Mutex();
        this._path = (0, import_path12.join)(path19, `${id}.json`);
        this._initial = initial;
      }
      /**
       * Updates data by replacing it with the given value.
       * @param data New data to replace the previous one.
       */
      async set(data) {
        await this._lock.runExclusive(async () => {
          this._data = data;
          try {
            if (data === void 0) {
              try {
                await import_fs7.promises.unlink(this._path);
              } catch (_2) {
              }
            } else {
              await import_fs7.promises.mkdir((0, import_path12.dirname)(this._path), { recursive: true });
              await import_fs7.promises.writeFile(this._path, JSON.stringify(data));
            }
          } catch (e) {
            debug.warn("Failed to write to store", e);
          }
        });
      }
      /**
       * Returns the current data.
       *
       * When invoked for the first time, it will try to load previously stored data
       * from disk. If the file does not exist, the initial value provided to the
       * constructor is used.
       */
      async get() {
        return this._lock.runExclusive(async () => {
          if (this._data === void 0) {
            try {
              this._data = JSON.parse(await import_fs7.promises.readFile(this._path, "utf8"), dateReviver);
            } catch (e) {
              this._data = this._initial;
            }
          }
          return this._data;
        });
      }
      /**
       * Updates data by passing it through the given function.
       * @param fn A function receiving the current data and returning new one.
       */
      async update(fn) {
        await this.set(fn(await this.get()));
      }
      /** Returns store to its initial state */
      async clear() {
        await this.set(this._initial);
      }
      /** Gets the Date that the file was last modified */
      async getModifiedDate() {
        try {
          return (await import_fs7.promises.stat(this._path))?.mtime;
        } catch (_2) {
          return void 0;
        }
      }
    };
    BufferedWriteStore = class extends Store {
      /**
       * Creates a new ThrottledStore.
       *
       * @param path A unique filename to store this data.
       * @param id A unique filename to store this data.
       * @param initial An initial value to initialize data with.
       * @param throttleTime The minimum time between writes
       */
      constructor(path19, id, initial, _throttleTime = 500) {
        super(path19, id, initial);
        this._throttleTime = _throttleTime;
      }
      /** @inheritdoc */
      async set(data) {
        this._data = data;
        this._pendingWrite = {
          // We overwrite the data for the pending write so that the latest data is written in the next flush
          data,
          // If there is already a pending timeout, we keep that rather than starting the timeout again
          timeout: this._pendingWrite?.timeout || setTimeout(() => this._writePending(), this._throttleTime)
        };
      }
      /** Writes the pending write to disk */
      _writePending() {
        if (this._pendingWrite) {
          const data = this._pendingWrite.data;
          this._pendingWrite = void 0;
          super.set(data).catch(() => {
          });
        }
      }
    };
  }
});

