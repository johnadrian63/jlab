import { Type, ViewContainerRef } from "@angular/core";

import { ICmsMenuItem } from "../../demo.app.cms.layout.navigation.data";
import { NavigationDisplayLinkHandler } from "../../../../../../shared/navigation/navigation.display.handler";
import { DemoAppCmsHeaderNavigationHorizontalUtilityLogout } from "./logout/demo.app.cms.header.navigation.horizontal.utility.logout";
import { DemoAppCmsHeaderNavigationHorizontalUtilityDropdown } from "./dropdown/demo.app.cms.header.navigation.horizontal.utility.dropdown";
import { ILayoutDisplayThemeSwitcherDisplayHandlerVisitor, LayoutDisplayThemeSwitcherHandler } from "../../../../../../../layout/shared/display/theme-switcher/layout.display.theme.switcher.handler";
import { INavigationHorizontalCdkDisplayHandlerVisitor, NavigationHorizontalCdkDropdownDisplayHandler, NavigationHorizontalCdkDisplayHandlerVisitor } from "../../../../../../shared/navigation/horizontal/cdk/navigation.horizontal.cdk.display.handler";

export interface IDemoAppCmsHeaderNavigationHorizontalMenuDisplayHandlerVisitor<T> extends INavigationHorizontalCdkDisplayHandlerVisitor<T>, ILayoutDisplayThemeSwitcherDisplayHandlerVisitor<T> {
    visitProfileDropdown(handler: DemoAppCmsHeaderNavigationHorizontalMenuProfileDropdownDisplayHandler): T;
    visitLogout(handler: DemoAppCmsHeaderNavigationHorizontalMenuProfileLogoutDisplayHandler): T;
    visitThemeSwitcher(handler: LayoutDisplayThemeSwitcherHandler): T;
}

export class DemoAppCmsHeaderNavigationHorizontalMenuProfileDropdownDisplayHandler extends NavigationHorizontalCdkDropdownDisplayHandler {
    constructor(public override readonly menu: ICmsMenuItem) {
        super(menu);
    }

    public override readonly renderer: Type<DemoAppCmsHeaderNavigationHorizontalUtilityDropdown> = DemoAppCmsHeaderNavigationHorizontalUtilityDropdown;

    public override accept<T>(visitor: IDemoAppCmsHeaderNavigationHorizontalMenuDisplayHandlerVisitor<T>): T {
        return visitor.visitProfileDropdown(this);
    }
}

export class DemoAppCmsHeaderNavigationHorizontalMenuProfileLogoutDisplayHandler extends NavigationHorizontalCdkDropdownDisplayHandler {
    constructor(public override readonly menu: ICmsMenuItem) {
        super(menu);
    }

    public override readonly renderer: Type<DemoAppCmsHeaderNavigationHorizontalUtilityLogout> = DemoAppCmsHeaderNavigationHorizontalUtilityLogout;

    public override accept<T>(visitor: IDemoAppCmsHeaderNavigationHorizontalMenuDisplayHandlerVisitor<T>): T {
        return visitor.visitLogout(this);
    }
}

export class DemoAppCmsHeaderNavigationHorizontalMenuLinkDisplayHandler extends NavigationDisplayLinkHandler {
    constructor(public override readonly menu: ICmsMenuItem) {
        super(menu);
    }
}

export class DemoAppCmsHeaderNavigationHorizontalMenuDisplayHandlerVisitor extends NavigationHorizontalCdkDisplayHandlerVisitor implements IDemoAppCmsHeaderNavigationHorizontalMenuDisplayHandlerVisitor<void> {
    constructor(vcr: ViewContainerRef) {
        super(vcr);
    }

    public visitProfileDropdown(handler: DemoAppCmsHeaderNavigationHorizontalMenuProfileDropdownDisplayHandler): void {
        let componentRef = this.vcr.createComponent(handler.renderer, {
            injector: this.vcr.injector
        });

        componentRef.instance.menu.set(handler.menu);

        componentRef.instance.menuClass = "mt-2.5";
        componentRef.instance.classes = "px-3 py-1 flex";

        componentRef.location.nativeElement.classList.add("w-full");
    }

    public visitThemeSwitcher(handler: LayoutDisplayThemeSwitcherHandler): void {
        const componentRef = this.vcr.createComponent(handler.renderer, {
            injector: this.vcr.injector
        });

        const instance = componentRef.instance;

        instance.menu.set(handler.menu);
        instance.classes = "font-semibold";

        componentRef.changeDetectorRef.detectChanges();
    }

    public visitLogout(handler: DemoAppCmsHeaderNavigationHorizontalMenuProfileLogoutDisplayHandler): void {
        const componentRef = this.vcr.createComponent(handler.renderer, {
            injector: this.vcr.injector
        });

        const instance = componentRef.instance;

        instance.menu.set(handler.menu);
        instance.classes = "font-semibold";

        componentRef.changeDetectorRef.detectChanges();
    }

    public override visitLink(handler: DemoAppCmsHeaderNavigationHorizontalMenuLinkDisplayHandler): void {
        const componentRef = this.vcr.createComponent(handler.renderer, {
            injector: this.vcr.injector
        });

        componentRef.instance.menu.set(handler.menu);
        componentRef.instance.classes = "px-3 py-1 flex whitespace-nowrap";
        componentRef.instance.activeClass = "";

        if (handler.menu.icon) {
            componentRef.instance.iconLeft = handler.menu.icon;
        }

        componentRef.changeDetectorRef.detectChanges();
    }
}
