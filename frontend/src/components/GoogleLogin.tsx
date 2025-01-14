import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import SecondaryButton from './button/SecondaryButton';
import { AppDispatch } from '../store/store';
import { googleLogin } from '../store/slices/authentificationSlice';

const GoogleLogin = () => {
  const dispatch: AppDispatch = useDispatch();
  const handleCredentialResponse = (response: any) => {
    const googleToken: string = response.credential;
    dispatch(googleLogin({ googleToken }));
  };

  useEffect(() => {
    if (window.google) {
      window.google.accounts.id.initialize({
        client_id:
          '113834098235-db3g5297lkdhsqhkq3amn9r2riaj8qfb.apps.googleusercontent.com',
        callback: handleCredentialResponse
      });

      window.google.accounts.id.renderButton(
        document.getElementById('googleSignInDiv'),
        {
          theme: 'outline',
          size: 'large'
        }
      );

      const googleButton = document.getElementById('googleSignInDiv');
      if (googleButton) {
        googleButton.style.width = '100%';
      }
    }
  }, []);

  return (
    <SecondaryButton
      size="medium"
      variant="outlined"
      fullWidth
      sx={{
        padding: 0,
        overflow: 'hidden',
        borderRadius: 5,
        boxShadow: 'none'
      }}
    >
      <div id="googleSignInDiv" />
    </SecondaryButton>
  );
};

export default GoogleLogin;
