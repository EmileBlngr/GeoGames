import React, { useState, useEffect } from 'react';
import { Box, Typography, styled } from '@mui/material';

interface CountdownTimerProps {
  seconds: number;
  onComplete?: () => void;
}

const CountdownGlobalBox = styled(Box)(() => ({
  justifyContent: 'center',
  alignItems: 'center',
  height: '100%',
  flexDirection: 'column',
  position: 'relative',
  display: 'flex'
}));

const CountdownBox = styled(Box)(() => ({
  top: 0,
  left: 0,
  bottom: 0,
  right: 0,
  position: 'absolute',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center'
}));

const CountdownNumber = styled(Typography)<{ animate: boolean }>(
  ({ animate }) => ({
    fontSize: '2rem',
    fontWeight: 'bold',
    position: 'relative',
    opacity: 1,
    transition: animate
      ? 'opacity 1.1s ease-in-out, transform 1s ease-in-out'
      : 'none',
    transform: animate ? 'scale(3)' : 'scale(0)',

    '&.fadeOut': {
      opacity: 0,
      transform: 'scale(2)'
    },

    '&.fadeIn': {
      opacity: 1,
      transform: 'scale(4)'
    }
  })
);

const CountdownTimer: React.FC<CountdownTimerProps> = ({
  seconds,
  onComplete
}) => {
  const [timeLeft, setTimeLeft] = useState<number>(seconds + 0.1);
  const [displayNumber, setDisplayNumber] = useState<number>(
    Math.ceil(seconds + 0.1)
  );
  const [animate, setAnimate] = useState<boolean>(false); // Pour contrôler l'animation

  useEffect(() => {
    if (timeLeft <= 0) {
      if (onComplete) onComplete();
      return;
    }

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        const newTime = Math.max(prev - 0.1, 0);
        const newDisplay = Math.ceil(newTime);

        if (newDisplay !== displayNumber) {
          setAnimate(true);
          setDisplayNumber(newDisplay);
        }

        return newTime;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [timeLeft, onComplete, displayNumber]);

  return (
    <CountdownGlobalBox>
      <CountdownBox>
        <CountdownNumber
          animate={animate}
          className={animate ? 'fadeIn' : ''}
          onTransitionEnd={() => setAnimate(false)} // Désactive l'animation après sa fin
        >
          {displayNumber}
        </CountdownNumber>
      </CountdownBox>
    </CountdownGlobalBox>
  );
};

export default CountdownTimer;
