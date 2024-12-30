import React, { useEffect, useState } from 'react';
import {
  Box,
  CircularProgress,
  styled,
  Theme,
  Typography
} from '@mui/material';
import { useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import InsightsIcon from '@mui/icons-material/Insights';
import BackArrowButton from '../../components/button/BackArrowButton';
import {
  quizFlowStore,
  fetchQuestionsClassic,
  clearQuestions,
  fetchSingleOrMultipleAnswerClassic,
  clearAnswers,
  fetchTextAnswerClassic,
  sendQuizResultsClassic,
  clearResults
} from '../../store/slices/quizFlowSlice';
import { AppDispatch } from '../../store/store';
import CountdownTimer from '../../components/timer/CountdownTimer';
import LeaveQuizDialog from '../../components/dialog/LeaveQuizDialog';
import { paleBlue } from '../../theme';
import PrimaryButton from '../../components/button/PrimaryButton';
import SingleOrMultipleAnswers from './SingleOrMultipleAnswers';
import {
  getScoreEarnedOnQuestion,
  isRightAnswerGuessed
} from './quizFlowHelper';
import { QuestionTypeEnum } from '../../types/question';
import TextAnswer from './TextAnswer';
import EndQuizDialog from '../../components/dialog/EndQuizDialog';
import QuestionTimer from '../../components/timer/QuestionTimer';

//#region styled components
const BoxHeaderTitle = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 8,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem',
    flex: 6
  }
}));

const ScoreIcon = styled(InsightsIcon)(({ theme }: { theme: Theme }) => ({
  fontSize: '1.4rem',
  borderRadius: 10,
  justifySelf: 'end',
  alignSelf: 'end',
  padding: 2,
  [theme.breakpoints.down('sm')]: {
    fontSize: '1.1rem',
    padding: 2
  }
}));

const BoxScore = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 2,
  display: 'flex',
  flexDirection: 'row',
  [theme.breakpoints.down('sm')]: {
    flexDirection: 'column'
  }
}));

const BoxQuestion = styled(Box)(({ theme }: { theme: Theme }) => ({
  display: 'flex',
  alignItems: 'center',
  flexDirection: 'column',
  marginTop: 5,
  paddingBlock: 10,
  borderRadius: 10,
  minHeight: 150,
  backgroundColor: paleBlue,
  boxShadow: theme.shadows[2]
}));

const BoxQuestionSentence = styled(Box)(({ theme }: { theme: Theme }) => ({
  backgroundColor: theme.palette.background.default,
  width: '90%',
  justifyItems: 'center',
  marginBottom: 5,
  marginTop: 10,
  paddingBlock: 20,
  borderRadius: 10,
  border: '1px solid',
  [theme.breakpoints.down('sm')]: {
    paddingInline: 10
  }
}));

const QuestionSentence = styled(Typography)(({ theme }: { theme: Theme }) => ({
  color: theme.palette.primary.main,
  fontWeight: 'bold',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.8rem'
  }
}));

const BoxIcon = styled(Box)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  alignItems: 'center',
  justifyContent: 'center',
  maxHeight: 200,
  backgroundColor: theme.palette.background.default,
  boxShadow: theme.shadows[1],
  marginBottom: 5
}));

const QuestionIcon = styled('img')(() => ({
  width: '100%',
  maxHeight: 200,
  objectFit: 'contain'
}));

const TotalScore = styled(Typography)(({ theme }: { theme: Theme }) => ({
  flex: 1,
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem'
  }
}));

const ComparedScore = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  fontWeight: 'bold',
  marginLeft: '3px',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.8rem'
  }
}));

const HeaderTitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '1rem'
  }
}));

const HeaderSubtitle = styled(Typography)(({ theme }: { theme: Theme }) => ({
  justifySelf: 'center',
  [theme.breakpoints.down('sm')]: {
    fontSize: '0.9rem'
  }
}));
//#endregion

const QuizFlow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();

  //#region useStates
  const [modalLeaveQuizOpen, setModalLeaveQuizOpen] = useState<boolean>(false);
  const [modalEndQuizOpen, setModalEndQuizOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState<number>(0);
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [currentRightAnswers, setCurrentRightAnswers] = useState<number>(0);
  const [answerIdsSelected, setAnswerIdsSelected] = useState<string[]>([]);
  const [answerTextWritten, setAnswerTextWritten] = useState<string>('');
  const [timeUsedOnTimer, setTimeUsedOnTimer] = useState<number>(0);
  //#endregion

  const idQuiz = decodeURIComponent(location.pathname.split('/').pop() || '');
  const indexQuestion = currentQuestionNumber - 1;
  //#region store states
  const { quizFlowClassic } = useSelector(quizFlowStore);
  const { classicSingleOrMultipleAnswerIds } = useSelector(quizFlowStore);
  const { classicTextAnswer } = useSelector(quizFlowStore);
  const { newRank } = useSelector(quizFlowStore);
  const { loadingResults } = useSelector(quizFlowStore);
  const { loadingAnswer } = useSelector(quizFlowStore);

  //#endregion
  const totalQuestion = quizFlowClassic?.questions.length || 0;
  const playerBestScore = quizFlowClassic?.playerBestScore || 0;
  const currentQuestion = quizFlowClassic?.questions[indexQuestion];
  const currentQuestionType =
    currentQuestion?.questionType || QuestionTypeEnum.SimpleAnswer;

  const isGuessPhase =
    (!classicSingleOrMultipleAnswerIds ||
      classicSingleOrMultipleAnswerIds.length === 0) &&
    (!classicTextAnswer || classicTextAnswer === '');

  const scoreComparedToBestScore =
    currentScore -
    (playerBestScore / totalQuestion) *
      (isGuessPhase ? currentQuestionNumber - 1 : currentQuestionNumber);
  //#region other methods
  const fetchQuiz = () => {
    dispatch(
      fetchQuestionsClassic({
        idUser: 'tempId',
        idQuiz: idQuiz
      })
    );
  };

  const scoreColor = () => {
    if (scoreComparedToBestScore > 0) return 'green';
    else if (scoreComparedToBestScore === 0) return 'grey';
    else if (scoreComparedToBestScore < 0) return 'orange';
    else return 'grey';
  };
  //#endregion
  //#region handle methods
  const handleBackClick = () => {
    setModalLeaveQuizOpen(true);
  };

  const handleContinueQuiz = () => {
    setModalLeaveQuizOpen(false);
    setModalEndQuizOpen(false);
  };

  const handleResetAllStates = () => {
    dispatch(clearQuestions());
    dispatch(clearAnswers());
    dispatch(clearResults());
    setCurrentQuestionNumber(0);
    setCurrentRightAnswers(0);
    setCurrentScore(0);
  };

  const handleLeaveQuiz = () => {
    handleResetAllStates();
    navigate(-1);
  };

  const handlePlayAgain = () => {
    setIsLoading(true);
    handleResetAllStates();
    handleContinueQuiz();
    fetchQuiz();
  };

  const handleCountDownComplete = () => {
    setCountdown(null);
    setCurrentQuestionNumber(1);
  };

  const handleSingleOrMultipleAnswerSelect = (answerIds: string[]) => {
    setAnswerIdsSelected(answerIds);
  };

  const handleTextAnswerSelect = (answerText: string) => {
    setAnswerTextWritten(answerText);
  };

  const handleNextQuestion = () => {
    dispatch(clearAnswers());
    setCurrentQuestionNumber(currentQuestionNumber + 1);
    setAnswerIdsSelected([]);
    setAnswerTextWritten('');
  };

  const handleOpenEndQuizModal = () => {
    dispatch(
      sendQuizResultsClassic({
        idUser: 'isTestUser',
        idQuiz: idQuiz,
        score: currentScore
      })
    );
    setModalEndQuizOpen(true);
  };

  const handleTimeUpdate = (remainingTime: number) => {
    if (currentQuestion?.timerEnabled) {
      setTimeUsedOnTimer(currentQuestion.timerSeconds - remainingTime);
    }
  };

  const handleValidateAnswer = () => {
    if (!quizFlowClassic || !currentQuestion) return;
    if (currentQuestionType === QuestionTypeEnum.TextAnswer) {
      dispatch(
        fetchTextAnswerClassic({
          idUser: 'testId',
          idQuiz: idQuiz,
          idQuestion: currentQuestion.idQuestion
        })
      );
    } else if (
      currentQuestionType === QuestionTypeEnum.SimpleAnswer ||
      currentQuestionType === QuestionTypeEnum.MultipleAnswers
    ) {
      dispatch(
        fetchSingleOrMultipleAnswerClassic({
          idUser: 'testId',
          idQuiz: idQuiz,
          idQuestion: currentQuestion.idQuestion
        })
      );
    }
  };
  //#endregion
  //#region useEffects
  useEffect(() => {
    fetchQuiz();
  }, [dispatch]);

  useEffect(() => {
    if (quizFlowClassic && quizFlowClassic.questions.length > 0) {
      setIsLoading(false);
      const counter = 0;
      setCountdown(counter);
    }
  }, [quizFlowClassic]);

  useEffect(() => {
    if (!isGuessPhase && quizFlowClassic && currentQuestion) {
      const timerInfo = {
        isTimer: currentQuestion.timerEnabled,
        timerDuration: currentQuestion.timerSeconds,
        timeUsed: timeUsedOnTimer
      };
      const answerInfo = {
        questionType: currentQuestionType,
        correctAnswerIds: classicSingleOrMultipleAnswerIds,
        selectedAnswerIds: answerIdsSelected,
        textAnswer: answerTextWritten,
        rightTextAnswer: classicTextAnswer
      };
      setCurrentScore(
        currentScore + getScoreEarnedOnQuestion(timerInfo, answerInfo)
      );
      if (isRightAnswerGuessed(answerInfo))
        setCurrentRightAnswers(currentRightAnswers + 1);
    }
  }, [classicSingleOrMultipleAnswerIds, classicTextAnswer]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        if (loadingAnswer) return;
        event.preventDefault();
        if (isGuessPhase) {
          handleValidateAnswer();
        } else if (totalQuestion === currentQuestionNumber) {
          handleOpenEndQuizModal();
        } else {
          handleNextQuestion();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isGuessPhase, handleValidateAnswer, handleNextQuestion]);

  //#endregion
  //#region RenderComponents
  const renderLoader = () => {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100vh"
      >
        <CircularProgress size={80} />
      </Box>
    );
  };

  const renderCountDown = () => {
    return <CountdownTimer seconds={5} onComplete={handleCountDownComplete} />;
  };

  const renderTimerPart = () => {
    if (!currentQuestion?.timerEnabled) return null;

    return (
      <QuestionTimer
        timerEnabled={currentQuestion.timerEnabled}
        timerSeconds={currentQuestion.timerSeconds}
        onTimerEnd={handleValidateAnswer}
        pauseTimer={!isGuessPhase || loadingAnswer}
        onTimeUpdate={handleTimeUpdate}
      />
    );
  };

  const renderHeaderPart = () => {
    return (
      <Box display="flex" alignContent="center">
        <Box alignContent="center" flex={2}>
          <BackArrowButton onClick={handleBackClick} />
        </Box>
        <BoxHeaderTitle>
          <HeaderTitle variant="h2">Capitales du monde</HeaderTitle>
          <HeaderSubtitle variant="h3">
            Question {currentQuestionNumber}/{totalQuestion}
          </HeaderSubtitle>
        </BoxHeaderTitle>
        <BoxScore>
          <Box alignItems="end" flex={1} display="flex">
            <ScoreIcon
              color="secondary"
              sx={{ backgroundColor: scoreColor() }}
            />
            <ComparedScore variant="body1" sx={{ color: scoreColor() }}>
              {scoreComparedToBestScore > 0
                ? `+${scoreComparedToBestScore.toFixed(0)}`
                : scoreComparedToBestScore.toFixed(0)}
            </ComparedScore>
          </Box>
          <Box alignContent="end" flex={1}>
            <TotalScore variant="h1">{currentScore}</TotalScore>
          </Box>
        </BoxScore>
      </Box>
    );
  };
  const renderQuestionPart = () => {
    return (
      <BoxQuestion sx={{ marginBlock: currentQuestion?.image ? 1 : 5 }}>
        {currentQuestion?.image && (
          <BoxIcon>
            <QuestionIcon src={currentQuestion.image} alt="question_icon" />
          </BoxIcon>
        )}

        <BoxQuestionSentence sx={{ marginTop: currentQuestion?.image ? 0 : 3 }}>
          <QuestionSentence variant="h3">
            {currentQuestion?.statement}
          </QuestionSentence>
        </BoxQuestionSentence>
        <Typography
          color="primary"
          variant="body2"
          fontWeight="bold"
          sx={{ textDecoration: 'underline' }}
        >
          {currentQuestionType}
        </Typography>
      </BoxQuestion>
    );
  };

  const renderAnswersPart = () => {
    if (
      currentQuestionType === QuestionTypeEnum.SimpleAnswer ||
      currentQuestionType === QuestionTypeEnum.MultipleAnswers
    ) {
      return (
        <SingleOrMultipleAnswers
          classicQuestions={quizFlowClassic?.questions || []}
          currentQuestionNumber={currentQuestionNumber}
          onAnswerSelect={handleSingleOrMultipleAnswerSelect}
          questionType={currentQuestionType}
          rightAnswerIds={classicSingleOrMultipleAnswerIds ?? []}
          isGuessPhase={isGuessPhase && !loadingAnswer}
        />
      );
    }

    if (currentQuestionType === QuestionTypeEnum.TextAnswer) {
      return (
        <TextAnswer
          currentQuestionNumber={currentQuestionNumber}
          onAnswerWritten={handleTextAnswerSelect}
          rightAnswer={classicTextAnswer}
          isGuessPhase={isGuessPhase && !loadingAnswer}
        />
      );
    }
  };
  const renderValidationPart = () => {
    return (
      <PrimaryButton
        size="large"
        fullWidth
        disabled={loadingAnswer}
        onClick={
          isGuessPhase
            ? handleValidateAnswer
            : totalQuestion === currentQuestionNumber
              ? handleOpenEndQuizModal
              : handleNextQuestion
        }
        sx={{ paddingBlock: 2, marginBottom: 2 }}
      >
        <Typography variant="button">
          {isGuessPhase
            ? answerIdsSelected.length === 0 && answerTextWritten === ''
              ? 'Passer la question'
              : 'Valider la réponse'
            : totalQuestion === currentQuestionNumber
              ? 'Terminer le quiz'
              : 'Passer à la question suivante'}
        </Typography>
      </PrimaryButton>
    );
  };
  //#endregion
  //#region Render main component
  return isLoading ? (
    renderLoader()
  ) : countdown !== null ? (
    renderCountDown()
  ) : (
    <Box>
      {/* Header */}
      {renderHeaderPart()}
      {/* Question Part */}
      {renderQuestionPart()}
      {/* Timer Part */}
      {renderTimerPart()}
      {/* Answers Part */}
      {renderAnswersPart()}
      {/* Validation Part */}
      {renderValidationPart()}
      {/* Modals */}
      <LeaveQuizDialog
        open={modalLeaveQuizOpen}
        onClose={handleContinueQuiz}
        onLeaveQuiz={handleLeaveQuiz}
      />
      <EndQuizDialog
        open={modalEndQuizOpen}
        onEndQuiz={handleLeaveQuiz}
        onClose={handleContinueQuiz}
        onPlayAgain={handlePlayAgain}
        quizInfo={{
          quizTitle: quizFlowClassic?.title || '',
          finalScore: currentScore,
          bestScore: playerBestScore,
          correctAnswers: currentRightAnswers,
          totalQuestions: quizFlowClassic?.questions.length || 0,
          newRank: newRank?.newRank || 0,
          totalPlayers: newRank?.totalPlayers || 0
        }}
        isLoading={loadingResults}
      />
    </Box>
  );
  //#endregion
};
export default QuizFlow;
