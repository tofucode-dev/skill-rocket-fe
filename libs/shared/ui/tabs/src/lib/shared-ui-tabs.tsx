import styled from 'styled-components';
import React, { FC } from 'react';
import { Tab, Tabs } from '@mui/material';
import { Event } from '@mui/icons-material';

/* eslint-disable-next-line */
export interface SharedUiTabsProps {
  tabs: any[];
  value: string;
  onChange: (
    event: React.SyntheticEvent<Element, Event>,
    value: string
  ) => void;
}

const StyledSharedUiTabs = styled.div``;

const StyledTabs = styled(Tabs)`
  height: 50px;
  background-color: ${({ theme }) => `${theme.palette.background.paper}`};
  border-radius: 0.5rem 0.5rem 0 0;

  & .MuiTabs-indicator {
    display: flex;
    justify-content: center;
    background: transparent;
  }
  & .Mui-selected {
    color: ${({ theme }) => `${theme.palette.secondary.main}`};
  }
`;

const StyledTab = styled(Tab)`
  text-transform: none;
  color: white;

  &.Mui-focusVisible {
    background-color: rgb(189, 28, 53);
  }
`;

const TabIndicator = styled.span`
  max-width: 40px;
  width: 100%;
  background-color: ${({ theme }) => `${theme.palette.secondary.main}`};
`;

export const SharedUiTabs: FC<SharedUiTabsProps> = ({
  tabs,
  onChange,
  value
}) => {
  return (
    <StyledSharedUiTabs>
      <StyledTabs
        TabIndicatorProps={{ children: <TabIndicator /> }}
        onChange={onChange}
        value={value}
      >
        {tabs.map((tab, index) => (
          <StyledTab
            key={`tabs-tab-${index}`}
            disableRipple
            value={tab.value}
            label={tab.label}
          />
        ))}
      </StyledTabs>
    </StyledSharedUiTabs>
  );
};
