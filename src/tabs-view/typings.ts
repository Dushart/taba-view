import type React from 'react';

import type { TabProps } from '@alfalab/core-components-tabs/typings';
import type { TabsDesktopProps } from '@alfalab/core-components-tabs/desktop';
import type { TabsMobileProps } from '@alfalab/core-components-tabs/mobile';

export type HandleChangeTabPayload = {
    selectedId: string;
};

export type TabsViewMainTabProps = Omit<TabProps, 'id'> & {
    id: string;
};

export type TabsViewSecondaryTabProps = Omit<TabProps, 'children' | 'id'> & {
    id: string;
};

export type TabsViewItem = {
    /**
     * Props for primary (main) tab.
     * Content (`children`) is optional and can be provided by caller.
     */
    mainTabProps: TabsViewMainTabProps;
    /**
     * Secondary tabs shown for this primary tab.
     */
    secondaryTabs?: TabsViewSecondaryTabProps[];
};

export type TabsViewProps = {
    tabs?: TabsViewItem[];
    /**
     * Controlled initial primary tab id.
     */
    activePrimaryTab?: string;
    /**
     * Extra props passed to main Tabs wrapper.
     */
    additionalMainTabsWrapperProps?: Partial<TabsDesktopProps & TabsMobileProps>;
    /**
     * Extra props passed to secondary Tabs wrapper.
     */
    additionalSecondaryTabsWrapperProps?: Partial<TabsDesktopProps & TabsMobileProps>;
    onMainTabChange?: (event: React.MouseEvent, payload: HandleChangeTabPayload) => void;
    onSecondaryTabChange?: (event: React.MouseEvent, payload: HandleChangeTabPayload) => void;
    dataTestId?: string;
};

