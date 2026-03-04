import type { TabsViewItem, TabsViewSecondaryTabProps } from './typings';

export function getInitialSecondaryTabsState(
    tabs: TabsViewItem[],
): Map<string, string | undefined> {
    const map = new Map<string, string | undefined>();

    tabs.forEach(({ mainTabProps, secondaryTabs }) => {
        map.set(mainTabProps.id, secondaryTabs?.[0]?.id);
    });

    return map;
}

export function getTabsMap(tabs: TabsViewItem[]): Map<string, TabsViewSecondaryTabProps[]> {
    const map = new Map<string, TabsViewSecondaryTabProps[]>();

    tabs.forEach(({ mainTabProps, secondaryTabs }) => {
        map.set(mainTabProps.id, secondaryTabs ?? []);
    });

    return map;
}

