// ../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/parser.js
var require_parser = __commonJS({
  "../../../../../../../../../private/tmp/buildkite-job-019ff710-bd2c-4a26-bac1-9ae57ec032d3/sand-release-build-019ff710-bd2c-4a26-bac1-9ae57ec032d3.KlMW8H97/pnpm-virtual-store/exif-parser@0.1.12/node_modules/exif-parser/lib/parser.js"(exports2, module2) {
    var jpeg2 = require_jpeg();
    var exif = require_exif();
    var simplify = require_simplify();
    function ExifResult(startMarker, tags, imageSize, thumbnailOffset, thumbnailLength, thumbnailType, app1Offset) {
      this.startMarker = startMarker;
      this.tags = tags;
      this.imageSize = imageSize;
      this.thumbnailOffset = thumbnailOffset;
      this.thumbnailLength = thumbnailLength;
      this.thumbnailType = thumbnailType;
      this.app1Offset = app1Offset;
    }
    ExifResult.prototype = {
      hasThumbnail: function(mime2) {
        if (!this.thumbnailOffset || !this.thumbnailLength) {
          return false;
        }
        if (typeof mime2 !== "string") {
          return true;
        }
        if (mime2.toLowerCase().trim() === "image/jpeg") {
          return this.thumbnailType === 6;
        }
        if (mime2.toLowerCase().trim() === "image/tiff") {
          return this.thumbnailType === 1;
        }
        return false;
      },
      getThumbnailOffset: function() {
        return this.app1Offset + 6 + this.thumbnailOffset;
      },
      getThumbnailLength: function() {
        return this.thumbnailLength;
      },
      getThumbnailBuffer: function() {
        return this._getThumbnailStream().nextBuffer(this.thumbnailLength);
      },
      _getThumbnailStream: function() {
        return this.startMarker.openWithOffset(this.getThumbnailOffset());
      },
      getImageSize: function() {
        return this.imageSize;
      },
      getThumbnailSize: function() {
        var stream2 = this._getThumbnailStream(), size;
        jpeg2.parseSections(stream2, function(sectionType, sectionStream) {
          if (jpeg2.getSectionName(sectionType).name === "SOF") {
            size = jpeg2.getSizeFromSOFSection(sectionStream);
          }
        });
        return size;
      }
    };
    function Parser3(stream2) {
      this.stream = stream2;
      this.flags = {
        readBinaryTags: false,
        resolveTagNames: true,
        simplifyValues: true,
        imageSize: true,
        hidePointers: true,
        returnTags: true
      };
    }
    Parser3.prototype = {
      enableBinaryFields: function(enable2) {
        this.flags.readBinaryTags = !!enable2;
        return this;
      },
      enablePointers: function(enable2) {
        this.flags.hidePointers = !enable2;
        return this;
      },
      enableTagNames: function(enable2) {
        this.flags.resolveTagNames = !!enable2;
        return this;
      },
      enableImageSize: function(enable2) {
        this.flags.imageSize = !!enable2;
        return this;
      },
      enableReturnTags: function(enable2) {
        this.flags.returnTags = !!enable2;
        return this;
      },
      enableSimpleValues: function(enable2) {
        this.flags.simplifyValues = !!enable2;
        return this;
      },
      parse: function() {
        var start = this.stream.mark(), stream2 = start.openWithOffset(0), flags = this.flags, tags, imageSize, thumbnailOffset, thumbnailLength, thumbnailType, app1Offset, tagNames, getTagValue, setTagValue2;
        if (flags.resolveTagNames) {
          tagNames = require_exif_tags();
        }
        if (flags.resolveTagNames) {
          tags = {};
          getTagValue = function(t) {
            return tags[t.name];
          };
          setTagValue2 = function(t, value) {
            tags[t.name] = value;
          };
        } else {
          tags = [];
          getTagValue = function(t) {
            var i;
            for (i = 0; i < tags.length; ++i) {
              if (tags[i].type === t.type && tags[i].section === t.section) {
                return tags.value;
              }
            }
          };
          setTagValue2 = function(t, value) {
            var i;
            for (i = 0; i < tags.length; ++i) {
              if (tags[i].type === t.type && tags[i].section === t.section) {
                tags.value = value;
                return;
              }
            }
          };
        }
        jpeg2.parseSections(stream2, function(sectionType, sectionStream) {
          var validExifHeaders, sectionOffset = sectionStream.offsetFrom(start);
          if (sectionType === 225) {
            validExifHeaders = exif.parseTags(sectionStream, function(ifdSection, tagType, value, format2) {
              if (!flags.readBinaryTags && format2 === 7) {
                return;
              }
              if (tagType === 513) {
                thumbnailOffset = value[0];
                if (flags.hidePointers) {
                  return;
                }
              } else if (tagType === 514) {
                thumbnailLength = value[0];
                if (flags.hidePointers) {
                  return;
                }
              } else if (tagType === 259) {
                thumbnailType = value[0];
                if (flags.hidePointers) {
                  return;
                }
              }
              if (!flags.returnTags) {
                return;
              }
              if (flags.simplifyValues) {
                value = simplify.simplifyValue(value, format2);
              }
              if (flags.resolveTagNames) {
                var sectionTagNames = ifdSection === exif.GPSIFD ? tagNames.gps : tagNames.exif;
                var name = sectionTagNames[tagType];
                if (!name) {
                  name = tagNames.exif[tagType];
                }
                if (!tags.hasOwnProperty(name)) {
                  tags[name] = value;
                }
              } else {
                tags.push({
                  section: ifdSection,
                  type: tagType,
                  value
                });
              }
            });
            if (validExifHeaders) {
              app1Offset = sectionOffset;
            }
          } else if (flags.imageSize && jpeg2.getSectionName(sectionType).name === "SOF") {
            imageSize = jpeg2.getSizeFromSOFSection(sectionStream);
          }
        });
        if (flags.simplifyValues) {
          simplify.castDegreeValues(getTagValue, setTagValue2);
          simplify.castDateValues(getTagValue, setTagValue2);
        }
        return new ExifResult(start, tags, imageSize, thumbnailOffset, thumbnailLength, thumbnailType, app1Offset);
      }
    };
    module2.exports = Parser3;
  }
});

