import { NgClass } from "@angular/common";
import { Component, Input } from "@angular/core";
import { faUser } from "@fortawesome/free-solid-svg-icons";

import { NavigationDisplay } from "../../../../../../../shared/navigation/display/navigation.display";

@Component({
    selector: "app-demo-app-cms-header-navigation-horizontal-utility-logout",
    templateUrl: "./demo.app.cms.header.navigation.horizontal.utility.logout.html",
    imports: [
        NgClass
    ],
})
export class DemoAppCmsHeaderNavigationHorizontalUtilityLogout extends NavigationDisplay {
    public expandIcon = faUser;

    @Input() public menuClass: string = "";
}
