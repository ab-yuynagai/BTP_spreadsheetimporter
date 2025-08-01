"use strict";

sap.ui.define([], function () {
  "use strict";

  var AvailableOptions = /*#__PURE__*/function (AvailableOptions) {
    AvailableOptions["Strict"] = "strict";
    AvailableOptions["FieldMatchType"] = "fieldMatchType";
    AvailableOptions["DecimalSeperator"] = "decimalSeperator";
    return AvailableOptions;
  }(AvailableOptions || {});
  var FieldMatchType = /*#__PURE__*/function (FieldMatchType) {
    FieldMatchType["LabelTypeBrackets"] = "labelTypeBrackets";
    FieldMatchType["Label"] = "label";
    return FieldMatchType;
  }(FieldMatchType || {});
  const CustomMessageTypes = {
    MandatoryFieldNotFilled: {
      title: "MandatoryFieldNotFilled",
      group: true
    },
    ColumnNotFound: {
      title: "ColumnNotFound",
      group: false
    },
    ParsingError: {
      title: "ParsingError",
      group: true
    },
    CustomErrorGroup: {
      title: "CustomErrorGroup",
      group: true
    },
    CustomError: {
      title: "CustomError",
      group: false
    },
    Formatting: {
      title: "Formatting",
      group: true
    },
    DuplicateColumns: {
      title: "DuplicateColumns",
      group: false
    },
    MaxLengthExceeded: {
      title: "MaxLengthExceeded",
      group: true
    },
    ObjectNotFound: {
      title: "ObjectNotFound",
      group: true,
      update: true
    },
    DraftEntityMismatch: {
      title: "DraftEntityMismatch",
      group: true,
      update: true
    },
    DuplicateKeys: {
      title: "DuplicateKeys",
      group: true
    }
  };
  var MessageType = /*#__PURE__*/function (MessageType) {
    MessageType["Error"] = "Error";
    MessageType["Information"] = "Information";
    MessageType["None"] = "None";
    MessageType["Success"] = "Success";
    MessageType["Warning"] = "Warning";
    return MessageType;
  }(MessageType || {});
  var Action = /*#__PURE__*/function (Action) {
    Action["Create"] = "CREATE";
    Action["Update"] = "UPDATE";
    Action["Delete"] = "DELETE";
    return Action;
  }(Action || {});
  const DefaultConfigs = {
    DeepDownload: {
      addKeysToExport: false,
      setDraftStatus: true,
      deepExport: false,
      deepLevel: 0,
      showOptions: true,
      columns: []
    },
    Update: {
      fullUpdate: false,
      columns: []
    }
  };
  var __exports = {
    __esModule: true
  };
  __exports.AvailableOptions = AvailableOptions;
  __exports.FieldMatchType = FieldMatchType;
  __exports.CustomMessageTypes = CustomMessageTypes;
  __exports.MessageType = MessageType;
  __exports.Action = Action;
  __exports.DefaultConfigs = DefaultConfigs;
  return __exports;
});
