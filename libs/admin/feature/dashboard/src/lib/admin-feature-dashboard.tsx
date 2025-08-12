import styled from 'styled-components';
import { SharedUiContainerCard } from '@skill-rocket-fe/shared/ui/container-card';
import React, { FC, useEffect, useState } from 'react';
import { Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { Event } from '@mui/icons-material';
import { SharedUiTabs } from '@skill-rocket-fe/shared/ui/tabs';
import { AdminFeatureOrders } from '@skill-rocket-fe/admin/feature/orders';
import { AdminFeatureUsers } from '@skill-rocket-fe/admin/feature/users';

const StyledAdminFeatureDashboard = styled.div`
  padding: 4%;
  display: flex;
  justify-content: center;
  overflow: hidden;
  height: calc(100% - 80px);
`;
const tabs = [
  { label: 'Users', value: 'users' },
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

export const AdminFeatureDashboard: FC = () => {
  const location = useLocation();
  const path = location.pathname.split('/').pop() ?? tabs[0].value;
  const navigate = useNavigate();

  useEffect(() => {
    if (path === 'dashboard') {
      navigate('users');
      setSelectedTab('users');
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
    <StyledAdminFeatureDashboard>
      <StyledSharedUiContainerCard contentPadding={'0'}>
        <SharedUiTabs
          value={selectedTab}
          tabs={tabs}
          onChange={handleTabSelect}
        />
        <Content>
          <Routes>
            <Route path='users' element={<AdminFeatureUsers />} />
            <Route path='orders' element={<AdminFeatureOrders />} />
          </Routes>
        </Content>
      </StyledSharedUiContainerCard>
    </StyledAdminFeatureDashboard>
  );
};
