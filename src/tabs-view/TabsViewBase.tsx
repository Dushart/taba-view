import React from 'react';

import { Gap } from '@alfalab/core-components-gap';
import { Tab, TabsDesktop } from '@alfalab/core-components-tabs/desktop';
import { type TabsMobile } from '@alfalab/core-components-tabs/mobile';

import { type HandleChangeTabPayload, type TabsViewProps } from './typings';
import { getInitialSecondaryTabsState, getTabsMap } from './utils';

type Props = TabsViewProps &
    (
        | {
              mobile: true;
              TabsComponent: typeof TabsMobile;
          }
        | {
              mobile: false;
              TabsComponent: typeof TabsDesktop;
          }
    );

export const TabsViewBase: React.FC<Props> = ({
    tabs = [],
    activePrimaryTab: activePrimaryTabProp,
    additionalMainTabsWrapperProps,
    additionalSecondaryTabsWrapperProps,
    onMainTabChange,
    onSecondaryTabChange,
    dataTestId,
    TabsComponent,
}) => {
    const [activePrimaryTab, setActivePrimaryTab] = React.useState(
        activePrimaryTabProp || tabs?.[0]?.mainTabProps?.id,
    );
    const [secondaryTabsState, setSecondaryTabsState] = React.useState(() =>
        getInitialSecondaryTabsState(tabs),
    );

    const tabsMap = React.useMemo(() => getTabsMap(tabs), [tabs]);
    const activeSecondaryTabs = tabsMap.get(activePrimaryTab) ?? [];

    const handleChangeActivePrimaryTab = (
        event: React.MouseEvent,
        payload: { selectedId: string | number },
    ) => {
        const normalized: HandleChangeTabPayload = { selectedId: String(payload.selectedId) };
        onMainTabChange?.(event, normalized);
        setActivePrimaryTab(normalized.selectedId);
    };

    const handleChangeActiveSecondaryTab = (
        event: React.MouseEvent,
        payload: { selectedId: string | number },
    ) => {
        const normalized: HandleChangeTabPayload = { selectedId: String(payload.selectedId) };
        onSecondaryTabChange?.(event, normalized);
        setSecondaryTabsState((prevMapState) => {
            const next = new Map(prevMapState);
            next.set(activePrimaryTab, normalized.selectedId);
            return next;
        });
    };

    return (
        <React.Fragment>
            <TabsComponent
                {...additionalMainTabsWrapperProps}
                dataTestId={`${dataTestId}-main-tabs`}
                onChange={handleChangeActivePrimaryTab}
                selectedId={activePrimaryTab}
                scrollable={true}
            >
                {tabs.map(({ mainTabProps: { id, title, ...tabProps } }) => (
                    <Tab key={id} id={id} title={title} {...tabProps} />
                ))}
            </TabsComponent>
            {!!activeSecondaryTabs.length && (
                <React.Fragment>
                    <Gap size={24} />
                    <TabsComponent
                        {...additionalSecondaryTabsWrapperProps}
                        dataTestId={`${dataTestId}-secondary-tabs`}
                        view="secondary"
                        tagView="filled"
                        scrollable={true}
                        size="xs"
                        onChange={handleChangeActiveSecondaryTab}
                        selectedId={secondaryTabsState.get(activePrimaryTab)}
                    >
                        {activeSecondaryTabs.map(({ id, title, ...tabProps }) => (
                            <Tab key={id} id={id} title={title} {...tabProps} />
                        ))}
                    </TabsComponent>
                </React.Fragment>
            )}
        </React.Fragment>
    );
};

