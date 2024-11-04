import React, { ReactNode } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  DialogProps,
  styled,
  Divider
} from '@mui/material';
import CloseButton from '../button/CloseButton';

interface GeoGamesDialogProps extends DialogProps {
  title?: string;
  onClose: () => void;
  closeButtonText?: string;
  children?: ReactNode;
  actions?: ReactNode;
}

const StyledDialog = styled(Dialog)(() => ({}));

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
      <Divider />
      <DialogContent>{children}</DialogContent>
      <DialogActions>{actions}</DialogActions>
    </StyledDialog>
  );
};

export default GeoGamesDialog;
