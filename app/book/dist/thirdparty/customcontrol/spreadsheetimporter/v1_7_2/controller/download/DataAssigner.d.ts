declare module "cc/spreadsheetimporter/v1_7_2/controller/download/DataAssigner" {
    import ManagedObject from "sap/ui/base/ManagedObject";
    /**
     * @namespace cc.spreadsheetimporter.download.v1_7_2
     */
    export default class DataAssigner extends ManagedObject {
        /**
         * Recursively assigns data to entities and their sub-entities
         * @param data - The data to be assigned
         * @param entity - The entity to assign data to
         */
        assignData(data: any, entity: any): void;
        /**
         * Assigns data to the root entity
         * @param data - The data to be assigned
         * @param entity - The root entity
         */
        assignDataRoot(data: any, entity: any): void;
        /**
         * Assigns columns to the root entity
         * @param data - The data containing column information
         * @param entity - The root entity
         */
        assignColumnsRoot(data: any, entity: any): void;
        /**
         * Recursively assigns columns to sub-entities
         * @param data - The data containing column information
         * @param entity - The entity to assign columns to
         */
        assignColumns(data: any, entity: any): void;
    }
}
//# sourceMappingURL=DataAssigner.d.ts.map