import React from 'react';
import { IconButton, IconButtonProps, styled } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

interface BackArrowButtonProps extends Omit<IconButtonProps, 'onClick'> {
  onClick: () => void;
}

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  color: theme.palette.secondary.main,
  backgroundImage: theme.palette.button.gradient,
  '&:hover': {
    opacity: '0.9'
  }
}));

const BackArrowButton: React.FC<BackArrowButtonProps> = ({
  onClick,
  ...props
}) => {
  return (
    <StyledIconButton
      aria-label="close"
      onClick={onClick}
      sx={{}}
      size="small"
      {...props}
    >
      <ArrowBackIcon />
    </StyledIconButton>
  );
};

export default BackArrowButton;
