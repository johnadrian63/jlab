import { Component, effect, model, ModelSignal } from "@angular/core";

import { DataDisplayText } from "../../../../../shared/data-display/text";
import { DataDisplayAbstract } from "../../../../../shared/data-display/data.display.abstract";
import { IDataDisplayVisitor } from "../../../../../shared/data-display/data.display.visitor.interface";

@Component({
    selector: "app-demo-app-cms-user-display-role",
    templateUrl: "./demo.app.cms.user.display.role.html",
    imports: [DataDisplayText]
})
export class DemoAppCmsUserDisplayRole extends DataDisplayAbstract {
    public readonly role: ModelSignal<string> = model.required<string>();
    private readonly roleColorMapper = new Map<string, string>([
        ["admin", "bg-red-400",],
        ["user", "bg-blue-400"],
        ["moderator", "bg-orange-400"],
    ]);

    constructor() {
        super();

        effect(() => {
            const role = this.role();
            const roleColor = this.roleColorMapper.get(role);

            if (roleColor) {
                this.classes += `capitalize inline-flex rounded-md text-xs px-2 py-1 ${roleColor}`;
            }
        })
    }

    public override accept<T>(visitor: IDemoAppCmsUserDisplayRoleVisitor<T>): T {
        return visitor.visitRole(this);
    }
}

export interface IDemoAppCmsUserDisplayRoleVisitor<T> extends IDataDisplayVisitor<T> {
    visitRole(component: DemoAppCmsUserDisplayRole): T;
}
