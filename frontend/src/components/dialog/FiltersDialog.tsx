import React, { ReactNode } from 'react';
import { DialogProps } from '@mui/material';
import GeoGamesDialog from './GeoGamesDialog';

interface FiltersDialogProps extends DialogProps {
  onClose: () => void;
  closeButtonText?: string;
  actions?: ReactNode;
}

const FiltersDialog: React.FC<FiltersDialogProps> = ({
  onClose,
  actions,
  ...dialogProps
}) => {
  return (
    <GeoGamesDialog
      actions={actions}
      onClose={onClose}
      open={dialogProps.open}
      title="Recherche avancée"
    >
      test
    </GeoGamesDialog>
  );
};

export default FiltersDialog;
// {
//   /* <StyledDialog onClose={onClose} {...dialogProps}>
// <DialogTitle>
//   {title}
//   <CloseButton onClick={onClose} />
// </DialogTitle>
// <DialogContent>{children}</DialogContent>
// <DialogActions>{actions}</DialogActions>
// </StyledDialog> */
// }
