import React from 'react';

import { Gap } from '@alfalab/core-components-gap';
import { Tabs, Tab } from '@alfalab/core-components-tabs';
import type { TabsProps } from '@alfalab/core-components-tabs';

export type HandleChangeTabPayload = {
  selectedId: string | number;
};

type SecondaryTabConfig = {
  id: string | number;
  title: string;
  dataTestId?: string;
};

type MainTabProps = {
  id: string | number;
  title: string;
  dataTestId?: string;
};

type TabsConfigItem = {
  mainTabProps: MainTabProps;
  secondaryTabs?: SecondaryTabConfig[];
};

/** Subset of Tabs props allowed as wrapper overrides; children are supplied by TabsViewBase */
export type TabsWithoutChildrenProps = Partial<
  Pick<
    TabsProps,
    | 'view'
    | 'textStyle'
    | 'scrollable'
    | 'size'
    | 'tagView'
    | 'tagShape'
    | 'className'
    | 'containerClassName'
    | 'keepMounted'
    | 'fullWidthScroll'
  >
>;

export type TabsViewProps = {
  tabs?: TabsConfigItem[];
  activePrimaryTab?: string | number;
  additionalMainTabsWrapperProps?: TabsWithoutChildrenProps;
  additionalSecondaryTabsWrapperProps?: TabsWithoutChildrenProps;
  onMainTabChange?: (event: React.SyntheticEvent, payload: HandleChangeTabPayload) => void;
  onSecondaryTabChange?: (event: React.SyntheticEvent, payload: HandleChangeTabPayload) => void;
  dataTestId?: string;
};

type Props = TabsViewProps & {
  mobile: boolean;
  TabsComponent: unknown;
};

export const TabsViewBase: React.FC<Props> = ({
  tabs = [],
  activePrimaryTab: activePrimaryTabProp,
  additionalMainTabsWrapperProps,
  additionalSecondaryTabsWrapperProps,
  onMainTabChange,
  onSecondaryTabChange,
  dataTestId = 'tabs-view',
}) => {
  const [activePrimaryTab, setActivePrimaryTab] = React.useState(
    activePrimaryTabProp ?? tabs[0]?.mainTabProps.id,
  );

  const [secondaryTabsState, setSecondaryTabsState] = React.useState<
    Map<string | number, string | number | undefined>
  >(() => {
    const map = new Map<string | number, string | number | undefined>();

    tabs.forEach(({ mainTabProps, secondaryTabs }) => {
      map.set(mainTabProps.id, secondaryTabs?.[0]?.id);
    });

    return map;
  });

  const tabsMap = React.useMemo(() => {
    const map = new Map<string | number, SecondaryTabConfig[]>();

    tabs.forEach(({ mainTabProps, secondaryTabs }) => {
      map.set(mainTabProps.id, secondaryTabs ?? []);
    });

    return map;
  }, [tabs]);

  const handleChangeActivePrimaryTab = (
    event: React.SyntheticEvent,
    payload: HandleChangeTabPayload,
  ) => {
    onMainTabChange?.(event, payload);
    setActivePrimaryTab(payload.selectedId);
  };

  const handleChangeActiveSecondaryTab = (
    event: React.SyntheticEvent,
    payload: HandleChangeTabPayload,
  ) => {
    onSecondaryTabChange?.(event, payload);
    setSecondaryTabsState((prev) => {
      const next = new Map(prev);

      next.set(activePrimaryTab, payload.selectedId);

      return next;
    });
  };

  const secondaryTabs = tabsMap.get(activePrimaryTab) ?? [];

  return (
    <>
      <Tabs
        {...additionalMainTabsWrapperProps}
        dataTestId={`${dataTestId}-main-tabs`}
        onChange={handleChangeActivePrimaryTab}
        selectedId={activePrimaryTab}
        scrollable={true}
      >
        {tabs.map(({ mainTabProps }) => (
          <Tab key={mainTabProps.id} {...mainTabProps} dataTestId={mainTabProps.dataTestId} />
        ))}
      </Tabs>

      {secondaryTabs.length > 0 && (
        <>
          <Gap size={24} />

          <Tabs
            {...additionalSecondaryTabsWrapperProps}
            dataTestId={`${dataTestId}-secondary-tabs`}
            view="secondary"
            tagView="filled"
            scrollable={true}
            size="xs"
            onChange={handleChangeActiveSecondaryTab}
            selectedId={secondaryTabsState.get(activePrimaryTab)}
          >
            {secondaryTabs.map(({ id, ...props }) => (
              <Tab key={id} id={id} {...props} dataTestId={props.dataTestId} />
            ))}
          </Tabs>
        </>
      )}
    </>
  );
};

