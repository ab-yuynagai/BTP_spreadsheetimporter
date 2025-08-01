"use strict";

sap.ui.define(["sap/ui/base/ManagedObject"], function (ManagedObject) {
  "use strict";

  /**
   * @namespace cc.spreadsheetimporter.v1_7_2
   */
  const Logger = ManagedObject.extend("cc.spreadsheetimporter.v1_7_2.Logger", {
    returnObject: function _returnObject(object) {
      return object;
    }
  });
  return Logger;
});
