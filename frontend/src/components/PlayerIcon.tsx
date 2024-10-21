import { Avatar, styled } from '@mui/material';
import React from 'react';
import { avatarBackground } from '../theme';

const PlayerIconContainer = styled('div')<{}>(() => ({
  flex: 2,
  justifyItems: 'end',
  paddingRight: '3%'
}));

function stringAvatar(name: string) {
  const nameParts = name.split(' ');

  return {
    sx: {
      bgcolor: avatarBackground
    },
    children: `${nameParts[0][0]}${nameParts[1] ? nameParts[1][0] : ''}`
  };
}

const PlayerIcon = ({ playerName }: { playerName: string }) => {
  const avatarProps = stringAvatar(playerName);
  return (
    <PlayerIconContainer>
      <Avatar sx={avatarProps.sx}>{avatarProps.children}</Avatar>
    </PlayerIconContainer>
  );
};
export default PlayerIcon;
