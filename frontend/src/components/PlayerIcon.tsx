import { Avatar, IconButton, styled, Theme } from '@mui/material';
import React from 'react';
import { avatarBackground } from '../theme';

const PlayerIconContainer = styled('div')(({ theme }: { theme: Theme }) => ({
  flex: 2,
  display: 'flex',
  justifyContent: 'flex-end',
  paddingRight: '3%',
  [theme.breakpoints.down('sm')]: {
    flex: 1
  }
}));

const PlayerIcon = ({
  playerName,
  color,
  size,
  onClick
}: {
  playerName: string;
  color: string;
  size?: 'medium' | 'large';
  // eslint-disable-next-line no-unused-vars
  onClick?: (event: React.MouseEvent<HTMLElement>) => void;
}) => {
  const stringAvatar = () => {
    const nameParts = playerName.toUpperCase().split(' ');

    return {
      sx: {
        bgcolor: color ?? avatarBackground,
        padding: size === 'large' ? 5 : 0,
        fontSize: size === 'large' ? '2rem' : '1rem'
      },
      children: `${nameParts[0][0]}${nameParts[1] ? nameParts[1][0] : ''}`
    };
  };
  const avatarProps = stringAvatar();
  return (
    <PlayerIconContainer>
      <IconButton
        onClick={onClick}
        size={size}
        sx={{ ml: 2 }}
        aria-haspopup="true"
      >
        <Avatar sx={avatarProps.sx}>{avatarProps.children}</Avatar>
      </IconButton>
    </PlayerIconContainer>
  );
};
export default PlayerIcon;
