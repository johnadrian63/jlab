import { Injectable } from "@angular/core";

import { TableBuilderSelectionService } from "../../../../../shared/table-builder";

@Injectable()
export class DemoAppCmsProductTableBuilderSelectionService extends TableBuilderSelectionService {
    public override get masterSelectionEnabled(): boolean {
        return false;
    }
}
