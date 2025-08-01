sap.ui.define([
    "sap/m/MessageToast"
], function(MessageToast) {
    'use strict';

    return {
        create: async function(oEvent) {
            this.spreadsheetUploadCreate = await this.editFlow.getView().getController().getAppComponent()
            .createComponent({
                usage: "spreadsheetImporter",
                async: true,
                componentData: {
                    context: this,
                    tableId: "book::BooksList--fe::table::Books::LineItem-innerTable",
                    columns: ["ID", "title", "description", "price", "stock","author"],
                    createActiveEntity: true,
                }
            });
            this.spreadsheetUploadCreate.openSpreadsheetUploadDialog();
        },
        update: async function(oEvent) {
            this.spreadsheetUploadUpdate = await this.editFlow.getView().getController().getAppComponent()
            .createComponent({
                usage: "spreadsheetImporter",
                async: true,
                componentData: {
                    context: this,
                    debug: true,
                    action: "UPDATE",
                    tableId: "book::BooksList--fe::table::Books::LineItem-innerTable",
                    columns: ["ID", "title", "description", "price", "stock", "author"]
                }
            });
            this.spreadsheetUploadUpdate.openSpreadsheetUploadDialog();
        },
        download: async function(oEvent) {
            this.spreadsheetDownload = await this.editFlow.getView().getController().getAppComponent()
            .createComponent({
                usage: "spreadsheetImporter",
                async: true,
                componentData: {
                    context: this,
                    tableId: "book::BooksList--fe::table::Books::LineItem-innerTable"
                }
            });
            this.spreadsheetDownload.triggerDownloadSpreadsheet({
                deepLevel: 0,
                addKeysToExport: true,
                setDraftStatus: true,
                showOptions: false,
                columns: {"ID": {},
                    "title": {},
                    "description": {},
                    "price": {},
                    "stock": {},
                    "author": {}
                }
            });
        }
    };
});
