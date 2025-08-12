import { FC, useState } from 'react';
import {
  AppBar,
  Avatar,
  Box,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Tooltip,
  Typography
} from '@mui/material';
import { SharedUiGameSelect } from '@skill-rocket-fe/shared/ui/game-select';
import styled from 'styled-components';
import { GAMES_OPTIONS } from '@skill-rocket-fe/shared/constants';
import { GAME, ROLE } from '@skill-rocket-fe/shared/types';
import { useDispatch, useSelector } from 'react-redux';
import { userSelector } from '@skill-rocket-fe/user/state';
import { SharedUiButton } from '@skill-rocket-fe/shared/ui/button';
import { useLocation, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuthUtils } from '@skill-rocket-fe/shared/hooks';
import {
  navigationActions,
  selectedGameSelector
} from '@skill-rocket-fe/navigation/state';

/* eslint-disable-next-line */
export interface NavigationFeatureAppBarProps {}

const StyledNavigationFeatureAppBar = styled.div`
  width: 100%;
`;

const StyledToolbar = styled(Toolbar)`
  padding: 0 0.5rem;
  height: 80px;
`;

const StyledLogo = styled.img`
  width: 240px;
  height: 70px;
  margin: 0.5rem 2rem 0.5rem 0;
`;

const StyledAppBar = styled(AppBar)`
  background: ${({ theme }) => `${theme.palette.background.paper}`};
`;

export const NavigationFeatureAppBar: FC<NavigationFeatureAppBarProps> = () => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const user = useSelector(userSelector);
  const open = !!anchorEl;
  const selectedGame: GAME = useSelector(selectedGameSelector);
  const dispatch = useDispatch<any>();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { clearCredentials } = useAuthUtils();
  const location = useLocation();
  const onCoachBoard = location.pathname.includes('coaches');

  const handleLogout = () => {
    setAnchorEl(null);
    clearCredentials().then(() => {
      navigate('/');
    });
  };
  const handleProfile = () => {
    setAnchorEl(null);
    if (user?.roles.includes(ROLE.COACH)) {
      navigate('/coach/dashboard/profile');
    } else if (user?.roles.includes(ROLE.ADMIN)) {
      navigate('/admin/dashboard/users');
    } else {
      navigate('/student/dashboard/profile');
    }
    handleCloseUserMenu();
  };

  const settings = [
    { label: 'navigation.dashboard', onClick: handleProfile },
    { label: 'navigation.logout', onClick: handleLogout }
  ];

  const handleOpenUserMenu = (event: any) => {
    event.preventDefault();
    setAnchorEl(event.currentTarget);
    event.stopPropagation();
  };

  const handleCloseUserMenu = () => {
    setAnchorEl(null);
  };

  const handleLogoClick = () => {
    setAnchorEl(null);
    navigate('/');
  };

  const handleGameChange = (game: GAME) => {
    setAnchorEl(null);
    dispatch(navigationActions.setSelectedGame(game));
    onCoachBoard
      ? navigate(`/coaches/${game.split('_').join('-').toLowerCase()}`)
      : navigate(`/${game.split('_').join('-').toLowerCase()}-coaching`);
  };

  function stringToColor(string: string) {
    let hash = 0;
    let i;

    /* eslint-disable no-bitwise */
    for (i = 0; i < string.length; i += 1) {
      hash = string.charCodeAt(i) + ((hash << 5) - hash);
    }

    let color = '#';

    for (i = 0; i < 3; i += 1) {
      const value = (hash >> (i * 8)) & 0xff;
      color += `00${value.toString(16)}`.slice(-2);
    }
    /* eslint-enable no-bitwise */

    return color;
  }

  function stringAvatar(name: string) {
    return {
      sx: {
        bgcolor: stringToColor(name)
      },
      children: `${name[0]}${name[1]}`
    };
  }

  return (
    <StyledNavigationFeatureAppBar>
      <StyledAppBar position='static' enableColorOnDark>
        <Container maxWidth={false}>
          <StyledToolbar>
            <StyledLogo
              src={'/assets/logo-name.svg'}
              alt='logo'
              onClick={handleLogoClick}
            />
            <SharedUiGameSelect
              options={GAMES_OPTIONS}
              value={selectedGame}
              onChange={({ value }) => handleGameChange(value as GAME)}
            />

            <Box sx={{ marginLeft: 'auto' }}>
              {user ? (
                <>
                  <Tooltip title='Open settings' id='menu-tooltip'>
                    <IconButton
                      onClick={handleOpenUserMenu}
                      sx={{ p: 0 }}
                      id='menu-button'
                    >
                      <Avatar
                        alt={user.username}
                        {...stringAvatar(user.username)}
                      />
                    </IconButton>
                  </Tooltip>
                  <Menu
                    sx={{ mt: '45px' }}
                    id='menu-appbar'
                    anchorEl={anchorEl}
                    anchorOrigin={{
                      vertical: 'top',
                      horizontal: 'right'
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: 'top',
                      horizontal: 'right'
                    }}
                    open={open}
                    onClose={handleCloseUserMenu}
                  >
                    {settings.map((setting, index) => (
                      <MenuItem key={index} onClick={setting.onClick}>
                        <Typography textAlign='center'>
                          {t(setting.label)}
                        </Typography>
                      </MenuItem>
                    ))}
                  </Menu>
                </>
              ) : (
                <SharedUiButton
                  label={t('login.login')}
                  onClick={() => {
                    setAnchorEl(null);
                    navigate('/login');
                  }}
                  color='primary'
                  variant='contained'
                  size='medium'
                  height={'40px'}
                />
              )}
            </Box>
          </StyledToolbar>
        </Container>
      </StyledAppBar>
    </StyledNavigationFeatureAppBar>
  );
};
