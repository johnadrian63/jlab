import { IconDefinition, faUsers, faQuoteLeft, faFilePen, faTags, faTableList, faUtensils, faBoxesStacked, faHome } from "@fortawesome/free-solid-svg-icons";

import { IMenuItem } from "../../../shared/navigation/navigation.model";
import { LayoutDisplayThemeSwitcherHandler } from "../../../../layout/shared/display/theme-switcher/layout.display.theme.switcher.handler";
import { DemoAppCmsHeaderNavigationHorizontalMenuProfileDropdownDisplayHandler } from "./header/navigation/horizontal-utility/demo.app.cms.header.navigation.horizontal.utility.display.handler";

export interface ICmsMenuItem extends IMenuItem {
    icon?: IconDefinition | null;
    children?: ICmsMenuItem[];
}

export const demoAppCmsNavigationData: ICmsMenuItem[] = [
    {
        label: "user",
        text: "User Management",
        path: "/demo/cms/users",
        icon: faUsers,
    },
    {
        label: "product",
        text: "Product Management",
        path: "/demo/cms/products",
        icon: faBoxesStacked,
        children: [
            {
                label: "post_list",
                text: "List View",
                path: "/demo/cms/products/list-view",
                icon: faTableList,
            },
            {
                label: "post_list",
                text: "Gallery View",
                path: "/demo/cms/products/gallery-view",
                icon: faTableList,
            },
            {
                label: "post_tags",
                text: "Categories",
                path: "/demo/cms/products/categories",
                icon: faTags,
            }
        ]
    },
    {
        label: "post",
        text: "Posts Management",
        path: "/demo/cms/posts",
        icon: faFilePen,
        children: [
            {
                label: "post_list",
                text: "Posts",
                path: "/demo/cms/posts/list",
                icon: faTableList,
            },
            {
                label: "post_tags",
                text: "Tags",
                path: "/demo/cms/posts/tags",
                icon: faTags,
            }
        ]
    },
    {
        label: "recipes",
        text: "Recipes",
        path: "/demo/cms/recipes",
        icon: faUtensils
    },
    {
        label: "quotes",
        text: "Quotes",
        path: "/demo/cms/quotes",
        icon: faQuoteLeft
    },
];

export const demoAppCmsProfileNavigationData: ICmsMenuItem[] = [
    {
        label: "Main",
        text: "Main",
        icon: faHome,
        path: "/"
    },
    {
        label: "",
        text: "",
        handler: LayoutDisplayThemeSwitcherHandler
    },
    {
        label: "john",
        text: "John",
        handler: DemoAppCmsHeaderNavigationHorizontalMenuProfileDropdownDisplayHandler,
        children: [
            {
                label: "profile",
                text: "Profile",
            },
            {
                label: "logout",
                text: "Logout",
            },
        ]
    }
];
