import { IMenuItem } from "../../features/shared/navigation/navigation.model";
import { LayoutDisplayThemeSwitcherHandler } from "../shared/display/theme-switcher/layout.display.theme.switcher.handler";
import { LayoutDisplayGitHubLinkHandler, LayoutDisplayResponsiveLinkHandler } from "./layout.default.navigation.horizontal.display.handler";
import { NavigationHorizontalCdkDropdownLinkDisplayHandler } from "../../features/shared/navigation/horizontal/cdk/navigation.horizontal.cdk.display.handler";

export const layoutDefaultNavigationData: IMenuItem[] = [
    {
        label: "poc",
        text: "POC",
        path: "/poc",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "table_builder_basic",
                text: "Table Builder (Basic)",
                path: "/poc/table-builder"
            },
            {
                label: "dynamic_navigation",
                text: "Dynamic Navigation",
                path: "/poc/dynamic-navigation"
            },
            {
                label: "collapsible_navigation",
                text: "Collapsible Navigation",
                path: "/poc/collapsible-navigation"
            },
            {
                label: "nested_handler",
                text: "Nested Handler",
                path: "/poc/nested-handler"
            },
            {
                label: "resource_service",
                text: "Data Collator",
                path: "/poc/resource-service",
                children: [
                    {
                        label: "resource_service",
                        text: "Basic",
                        path: "/poc/data-collator-basic"
                    },
                    {
                        label: "resource_service",
                        text: "Advance",
                        path: "/poc/data-collator-advance"
                    },
                ]
            },
            {
                label: "input_service_bridge",
                text: "Input Service Bridge",
                path: "/poc/input-service-bridge",
            },
            {
                label: "filter_state",
                text: "Filter State",
                path: "/poc/filter-state",
            },
            {
                label: "sse",
                text: "Server-Side Events",
                path: "/poc/sse",
                children: [
                    {
                        label: "sse_event_source",
                        text: "Using Event Source",
                        path: "/poc/sse/event-source",
                    },
                    {
                        label: "sse_fetch",
                        text: "Using Fetch",
                        path: "/poc/sse/fetch",
                    },
                ]
            },
            // TODO: disable for now. Investigate why WebSocket doesn't work on Vercel.
            // {
            //     label: "websocket",
            //     text: "WebSocket",
            //     path: "/poc/websocket"
            // }
        ]
    },
    {
        label: "flex",
        text: "Flex",
        path: "/flex",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "flex_parent",
                text: "Parent",
                children: [
                    {
                        label: "flex_parent_flex",
                        text: "Flex",
                        path: "/flex/parent/basic"
                    },
                    {
                        label: "flex_parent_justify",
                        text: "Justify",
                        path: "/flex/parent/justify"
                    },
                    {
                        label: "flex_parent_align",
                        text: "Align",
                        path: "/flex/parent/align"
                    },
                    {
                        label: "flex_parent_gap",
                        text: "Gap",
                        path: "/flex/parent/gap"
                    },
                    {
                        label: "flex_parent_basis",
                        text: "Basis",
                        path: "/flex/parent/basis"
                    }
                ]
            },
            {
                label: "flex_child",
                text: "Child",
                children: [
                    {
                        label: "flex_child_flex",
                        text: "Self Align",
                        path: "/flex/child/self-align"
                    },
                    {
                        label: "flex_child_align_items",
                        text: "Align Items",
                        path: "/flex/child/align-items"
                    },
                    {
                        label: "flex_child_grow",
                        text: "Grow",
                        path: "/flex/child/grow"
                    },
                    {
                        label: "flex_child_shrink",
                        text: "Shrink",
                        path: "/flex/child/shrink"
                    }
                ]
            }
        ]
    },
    {
        label: "grid",
        text: "Grid",
        path: "/grid",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "grid",
                text: "Grid Column",
                path: "/grid/grid-column",
            },
            {
                label: "grid",
                text: "Grid Row",
                path: "/grid/grid-row",
            },
            {
                label: "grid",
                text: "Grid Flow",
                path: "/grid/grid-flow",
            }
        ]
    },
    {
        label: "ng",
        text: "NG",
        path: "/ng",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "signal_forms",
                text: "Signal Forms",
                path: "/ng/signal-form/using-submit",
            },
            {
                label: "signal_resource",
                text: "Signal Resource",
                path: "/ng/signal-resource",
            },
            {
                label: "signals",
                text: "Signals",
                path: "/ng/signal",
            },
            // {
            //     label: "error_handling",
            //     text: "Error Handling",
            //     path: "/ng/error-handling",
            // },
            {
                label: "vcr",
                text: "ViewContainerRef",
                path: "/ng/vcr",
            },
            {
                label: "Interceptor",
                text: "Interceptor",
                path: "/ng/interceptor",
            },
        ]
    },
    {
        label: "material",
        text: "Material",
        path: "/material"
    },
    {
        label: "design_patterns",
        text: "Design Patterns",
        path: "/design-patterns"
    },
    {
        label: "demo_app",
        text: "Demo App",
        path: "/demo",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "demo_app_cms",
                text: "CMS",
                path: "/demo/cms",
            },
            {
                label: "demo_app_ladder_game",
                text: "Ladder Game",
                path: "/ladder-game",
            }
        ]
    },
    {
        label: "iot",
        text: "IoT",
        path: "/iot",
        handler: NavigationHorizontalCdkDropdownLinkDisplayHandler,
        children: [
            {
                label: "aot_afk_tracker",
                text: "AFK Tracker",
                path: "/iot/afk-tracker",
            },
            {
                label: "aot_leanometer",
                text: "Leanometer",
                path: "/iot/leanometer",
            },
        ]
    },
    {
        label: "responsive_layout",
        text: "CMS Layout",
        path: "/example/responsive",
        target: "_blank",
        handler: LayoutDisplayResponsiveLinkHandler
    },
    {
        label: "github",
        text: "Github",
        path: "https://github.com/johnadrian63/jlab",
        target: "_blank",
        handler: LayoutDisplayGitHubLinkHandler
    },
    {
        label: "",
        text: "",
        handler: LayoutDisplayThemeSwitcherHandler
    }
];
