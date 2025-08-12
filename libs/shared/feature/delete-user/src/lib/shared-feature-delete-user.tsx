import styled from 'styled-components';
import React, { FC, useState } from 'react';
import { useSelector } from 'react-redux';
import { modalPropsSelector } from '@skill-rocket-fe/popups/state';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { api } from '@skill-rocket-fe/shared/api';

/* eslint-disable-next-line */
export interface SharedFeatureDeleteUserProps {}

const StyledSharedFeatureDeleteUser = styled.div`
  padding: 2rem 2rem 2rem 2rem;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 500px;
`;

const Content = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
`;
const Title = styled.div`
  font-size: 24px;
  font-weight: 500;
  margin-bottom: 1rem;
`;
const Description = styled.div`
  font-size: 14px;
  margin-bottom: 1rem;
`;

const Buttons = styled.div`
  margin-top: auto;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  height: 50px;
  width: 100%;
`;

const ListItem = styled.li`
  font-weight: 400;
`;

const List = styled.ul``;

export const SharedFeatureDeleteUser: FC<SharedFeatureDeleteUserProps> = () => {
  const { email, id, username, onSuccess, onError } =
    useSelector(modalPropsSelector);
  const [loading, setLoading] = useState<boolean>(false);

  const onConfirm = () => {
    setLoading(true);
    api
      .delete(`/admin/user/${id}`)
      .then((res) => {
        setLoading(false);
        onSuccess();
      })
      .catch((error) => {
        setLoading(false);
        onError(error);
      });
  };

  return (
    <StyledSharedFeatureDeleteUser>
      <Content>
        <Title>Confirm deletion!</Title>
        <Description>
          Are you sure you want to delete user:
          <List>
            <ListItem>
              Email: <b>{email}</b>
            </ListItem>
            <ListItem>
              Username: <b>{username}</b>
            </ListItem>
          </List>
        </Description>
        <Buttons>
          <SharedUiButton
            height={'50px'}
            disabled={loading}
            label={'Delete'}
            onClick={onConfirm}
            color={'error'}
            variant={'contained'}
          />
        </Buttons>
      </Content>
    </StyledSharedFeatureDeleteUser>
  );
};
