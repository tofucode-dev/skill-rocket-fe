import styled from 'styled-components';
import React, { FC, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { SharedUiContainerCard } from '@skill-rocket-fe/shared/ui/container-card';
import { Event } from '@mui/icons-material';
import { SharedUiTabs } from '@skill-rocket-fe/shared/ui/tabs';
import { StudentFeatureProfile } from '@skill-rocket-fe/student/feature/profile';
import { StudentFeatureOrders } from '@skill-rocket-fe/student/feature/orders';
import { StudentFeatureSettings } from '@skill-rocket-fe/student/feature/settings';

const StyledStudentFeatureDashboard = styled.div`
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

export const StudentFeatureDashboard: FC = () => {
  const location = useLocation();
  const path = location.pathname.split('/').pop() ?? tabs[0].value;
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState(path);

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

  return (
    <StyledStudentFeatureDashboard>
      <StyledSharedUiContainerCard contentPadding={'0'}>
        <SharedUiTabs
          value={selectedTab}
          tabs={tabs}
          onChange={handleTabSelect}
        />
        <Content>
          <Routes>
            <Route path='profile' element={<StudentFeatureProfile />} />
            <Route path='orders' element={<StudentFeatureOrders />} />
            <Route path='settings' element={<StudentFeatureSettings />} />
          </Routes>
        </Content>
      </StyledSharedUiContainerCard>
    </StyledStudentFeatureDashboard>
  );
};
