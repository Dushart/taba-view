import { Space } from '@alfalab/core-components-space';
import { TabsDesktop } from '@alfalab/core-components-tabs/desktop';

import { TabsViewBase } from './tabs-view';
import type { TabsViewProps, TabsWithoutChildrenProps } from './tabs-view';

const tabsConfig: TabsViewProps['tabs'] = [
  {
    mainTabProps: {
      id: 'primary-1',
      title: 'TabPrimary 1',
      dataTestId: 'primary-1',
    },
    secondaryTabs: [
      {
        id: 'secondary-1',
        title: 'TabSecondary 1',
        dataTestId: 'secondary-1',
      },
      {
        id: 'secondary-2',
        title: 'TabSecondary 2',
        dataTestId: 'secondary-2',
      },
    ],
  },
  {
    mainTabProps: {
      id: 'primary-2',
      title: 'TabPrimary 2',
      dataTestId: 'primary-2',
    },
    secondaryTabs: [
      {
        id: 'secondary-3',
        title: 'TabSecondary 3',
        dataTestId: 'secondary-3',
      },
      {
        id: 'secondary-4',
        title: 'TabSecondary 4',
        dataTestId: 'secondary-4',
      },
    ],
  },
];

export function App() {
  return (
    <div className="page" data-node-id="42:4968">
      <div className="frame">
        <Space direction="vertical" size={16} fullWidth>
          <TabsViewBase
            mobile={false}
            TabsComponent={TabsDesktop}
            tabs={tabsConfig}
            dataTestId="layout-tabs"
            additionalMainTabsWrapperProps={
              {
                view: 'primary',
                textStyle: 'action-primary-large',
                scrollable: false,
              } satisfies TabsWithoutChildrenProps
            }
            additionalSecondaryTabsWrapperProps={
              { tagShape: 'rounded' } satisfies TabsWithoutChildrenProps
            }
          />
        </Space>
      </div>
    </div>
  );
}

