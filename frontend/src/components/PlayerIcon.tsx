import { Avatar, ButtonBase, styled, Theme } from '@mui/material';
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
  onClick
}: {
  playerName: string;
  color: string;
  onClick?: () => void;
}) => {
  const stringAvatar = () => {
    const nameParts = playerName.split(' ');

    return {
      sx: {
        bgcolor: color ?? avatarBackground
      },
      children: `${nameParts[0][0]}${nameParts[1] ? nameParts[1][0] : ''}`
    };
  };
  const avatarProps = stringAvatar();
  return (
    <PlayerIconContainer>
      <ButtonBase onClick={onClick} sx={{ borderRadius: '50%' }}>
        <Avatar sx={avatarProps.sx}>{avatarProps.children}</Avatar>
      </ButtonBase>
    </PlayerIconContainer>
  );
};
export default PlayerIcon;
