import { Space } from '@alfalab/core-components-space';

import { TabsViewBase } from './tabs-view/TabsViewBase';
import { TabsDesktop } from '@alfalab/core-components-tabs/desktop';

export function App() {
  return (
    <div className="page" data-node-id="42:4968">
      <div className="frame">
        <Space direction="vertical" size={16} fullWidth>
          <TabsViewBase
            dataTestId="example"
            mobile={false}
            TabsComponent={TabsDesktop}
            additionalMainTabsWrapperProps={{
              view: 'primary',
              textStyle: 'action-primary-large',
              scrollable: false,
            }}
            additionalSecondaryTabsWrapperProps={{
              tagShape: 'rounded',
              scrollable: false,
            }}
            tabs={[
              {
                mainTabProps: { id: 'primary-1', title: 'TabPrimary 1' },
                secondaryTabs: [
                  { id: 'secondary-1', title: 'TabSecondary 1' },
                  { id: 'secondary-2', title: 'TabSecondary 2' },
                ],
              },
              {
                mainTabProps: { id: 'primary-2', title: 'TabPrimary 2' },
                secondaryTabs: [
                  { id: 'secondary-3', title: 'TabSecondary 3' },
                  { id: 'secondary-4', title: 'TabSecondary 4' },
                ],
              },
            ]}
          />
        </Space>
      </div>
    </div>
  );
}

