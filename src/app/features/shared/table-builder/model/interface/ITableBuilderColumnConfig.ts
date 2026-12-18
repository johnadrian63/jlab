import { Type } from "@angular/core";

import { DataDisplayAbstract } from "../../../data-display/data.display.abstract";

export interface ITableBuilderColumnConfig {
    renderer: Type<DataDisplayAbstract>;
}
