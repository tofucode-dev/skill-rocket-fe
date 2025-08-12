import styled from 'styled-components';
import React, { FC, useEffect, useState } from 'react';
import { SharedUiTabs } from '@skill-rocket-fe/shared/ui/tabs';
import { SharedUiContainerCard } from '@skill-rocket-fe/shared/ui/container-card';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { CoachFeatureProfile } from '@skill-rocket-fe/coach/feature/profile';
import { CoachFeatureOrders } from '@skill-rocket-fe/coach/feature/orders';
import { SharedFeatureUserSettings } from '@skill-rocket-fe/shared/feature/user-settings';
import { Event } from '@mui/icons-material';

/* eslint-disable-next-line */
export interface CoachFeatureDashboardProps {}

const StyledCoachFeatureDashboard = styled.div`
  padding: 4%;
  display: flex;
  justify-content: center;
  overflow: hidden;
  height: calc(100% - 80px);
`;
const tabs = [
  { label: 'Profile', value: 'profile' },
  { label: 'Orders', value: 'orders' } /*,
  { label: 'Settings', value: 'settings' }*/
];

const Content = styled.div`
  padding: 2rem;
  overflow-y: auto;
  height: calc(100% - 50px);
`;

const StyledSharedUiContainerCard = styled(SharedUiContainerCard)`
  height: 100%;
  position: relative;
  width: 100%;
`;

export const CoachFeatureDashboard: FC<CoachFeatureDashboardProps> = () => {
  const location = useLocation();
  const path = location.pathname.split('/').pop() ?? tabs[0].value;
  const navigate = useNavigate();

  useEffect(() => {
    if (path === 'dashboard') {
      navigate('profile');
      setSelectedTab('profile');
    }
  }, [location]);

  const handleTabSelect = (
    event: React.SyntheticEvent<Element, Event>,
    value: string
  ) => {
    setSelectedTab(value);
    navigate(`./${value}`);
  };

  const [selectedTab, setSelectedTab] = useState(path);

  return (
    <StyledCoachFeatureDashboard>
      <StyledSharedUiContainerCard contentPadding={'0'}>
        <SharedUiTabs
          value={selectedTab}
          tabs={tabs}
          onChange={handleTabSelect}
        />
        <Content>
          <Routes>
            <Route path='profile' element={<CoachFeatureProfile />} />
            <Route path='orders' element={<CoachFeatureOrders />} />
            <Route path='settings' element={<SharedFeatureUserSettings />} />
          </Routes>
        </Content>
      </StyledSharedUiContainerCard>
    </StyledCoachFeatureDashboard>
  );
};
