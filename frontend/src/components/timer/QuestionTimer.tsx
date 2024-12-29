import { Box, LinearProgress, Typography, useTheme } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import throttle from 'lodash/throttle';
import { formatTimer } from '../../utils/format';

const QuestionTimer = ({
  timerEnabled,
  timerSeconds,
  onTimerEnd,
  pauseTimer,
  onTimeUpdate // Nouvelle prop
}: {
  timerEnabled: boolean;
  timerSeconds: number;
  onTimerEnd: () => void;
  pauseTimer: boolean;
  // eslint-disable-next-line no-unused-vars
  onTimeUpdate?: (remainingTime: number) => void;
}) => {
  const [timeLeft, setTimeLeft] = useState(timerSeconds);
  const timerStartRef = useRef<number | null>(null);
  const remainingTimeRef = useRef<number>(timerSeconds);
  const initialTimerSecondsRef = useRef<number>(timerSeconds);
  const theme = useTheme();

  useEffect(() => {
    if (!timerEnabled || pauseTimer) return;

    if (!timerStartRef.current) {
      setTimeLeft(remainingTimeRef.current);
      timerStartRef.current = Date.now();
    }

    const updateTimer = throttle(() => {
      if (!timerStartRef.current) return;
      const elapsed = Math.floor((Date.now() - timerStartRef.current) / 1000);
      const elapsedDecimal = (Date.now() - timerStartRef.current) / 1000;
      const remaining = Math.max(0, initialTimerSecondsRef.current - elapsed);
      const remainingDecimal = initialTimerSecondsRef.current - elapsedDecimal;
      setTimeLeft(remaining);
      remainingTimeRef.current = remaining;

      if (onTimeUpdate) {
        onTimeUpdate(remainingDecimal);
      }

      if (remaining === 0) {
        onTimerEnd();
      }
    }, 100);

    const interval = setInterval(updateTimer, 100);
    return () => clearInterval(interval);
  }, [timerEnabled, timerSeconds, onTimerEnd, pauseTimer, onTimeUpdate]);

  useEffect(() => {
    if (!pauseTimer) {
      timerStartRef.current = Date.now();
      remainingTimeRef.current = timerSeconds;
      initialTimerSecondsRef.current = timerSeconds;
    }
  }, [pauseTimer]);

  const progress = (timeLeft / timerSeconds) * 100;

  return (
    <Box sx={{ width: '100%', mt: 2 }}>
      <Typography variant="body1" align="center" fontWeight="bold" mt={1}>
        {timeLeft === 0
          ? 'Temps écoulé !'
          : `Temps restant : ${formatTimer(timeLeft)}`}
      </Typography>
      <LinearProgress
        variant="determinate"
        value={progress}
        sx={{
          height: 10,
          borderRadius: 5,
          backgroundColor: theme.palette.grey[300],
          '& .MuiLinearProgress-bar': {
            transition: 'width 0.1s linear',
            backgroundImage: theme.palette.button.gradient
          }
        }}
      />
    </Box>
  );
};

export default QuestionTimer;
