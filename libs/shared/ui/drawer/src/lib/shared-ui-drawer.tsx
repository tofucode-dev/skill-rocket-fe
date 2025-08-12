import styled from 'styled-components';

const StyledSharedUiDrawer = styled.div`
  color: pink;
`;

export function SharedUiDrawer() {
  return (
    <StyledSharedUiDrawer>
      <h1>Welcome to SharedUiDrawer!</h1>
    </StyledSharedUiDrawer>
  );
}

export default SharedUiDrawer;
