import React, { ReactNode } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  DialogProps,
  styled
} from '@mui/material';
import CloseButton from '../button/CloseButton';

interface GeoGamesDialogProps extends DialogProps {
  title?: string;
  onClose: () => void;
  closeButtonText?: string;
  children?: ReactNode;
  actions?: ReactNode;
}

const StyledDialog = styled(Dialog)(() => ({
  '& .MuiDialog-paper': {
    minWidth: '400px',
    minHeight: '200px'
  }
}));

const GeoGamesDialog: React.FC<GeoGamesDialogProps> = ({
  title,
  onClose,
  children,
  actions,
  ...dialogProps
}) => {
  return (
    <StyledDialog onClose={onClose} {...dialogProps}>
      <DialogTitle>
        {title}
        <CloseButton onClick={onClose} />
      </DialogTitle>
      <DialogContent>{children}</DialogContent>
      <DialogActions>{actions}</DialogActions>
    </StyledDialog>
  );
};

export default GeoGamesDialog;
