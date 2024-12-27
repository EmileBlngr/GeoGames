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
  fetchTextAnswerClassic
} from '../../store/slices/quizFlowSlice';
import { AppDispatch } from '../../store/store';
import CountdownTimer from '../../components/timer/CountdownTimer';
import LeaveQuizDialog from '../../components/dialog/LeaveQuizDialog';
import { paleBlue } from '../../theme';
import { europeBanner } from '../../assets/_export';
import PrimaryButton from '../../components/button/PrimaryButton';
import SingleOrMultipleAnswers from './SingleOrMultipleAnswers';
import { getScoreEarnedOnQuestion } from './quizFlowHelper';
import { QuestionTypeEnum } from '../../types/question';
import TextAnswer from './TextAnswer';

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
  minHeight: 250,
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
  width: '60%',
  borderRadius: 20,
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

const QuizFlow = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch: AppDispatch = useDispatch();
  // const theme = useTheme();

  //#region useStates
  const [modalLeaveQuizOpen, setModalLeaveQuizOpen] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState(true);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [currentQuestionNumber, setCurrentQuestionNumber] = useState<number>(0);
  const [currentScore, setCurrentScore] = useState<number>(0);
  const [answerIdsSelected, setAnswerIdsSelected] = useState<string[]>([]);
  const [answerTextWritten, setAnswerTextWritten] = useState<string>('');

  //#endregion

  const idQuiz = decodeURIComponent(location.pathname.split('/').pop() || '');
  const playerBestScore = 5000;
  const totalQuestion = 10;
  const indexQuestion = currentQuestionNumber - 1;
  const scoreComparedToBestScore =
    currentScore -
    (playerBestScore / totalQuestion) * (currentQuestionNumber - 1);
  const { classicQuestions } = useSelector(quizFlowStore);
  const { classicSingleOrMultipleAnswerIds } = useSelector(quizFlowStore);
  const { classicTextAnswer } = useSelector(quizFlowStore);

  const currentQuestionType = classicQuestions[indexQuestion]?.questionType;
  const isGuessPhase =
    (!classicSingleOrMultipleAnswerIds ||
      classicSingleOrMultipleAnswerIds.length === 0) &&
    (!classicTextAnswer || classicTextAnswer === '');

  //#region handle methods
  const handleBackClick = () => {
    setModalLeaveQuizOpen(true);
  };

  const handleLeaveQuiz = () => {
    dispatch(clearQuestions());
    navigate(-1);
  };

  const handleContinueQuiz = () => {
    setModalLeaveQuizOpen(false);
  };

  const handleTimerComplete = () => {
    setTimeout(() => {
      setCountdown(null);
    }, 0);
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
  };

  const handleValidateAnswer = () => {
    if (currentQuestionType === QuestionTypeEnum.TextAnswer) {
      dispatch(
        fetchTextAnswerClassic({
          idUser: 'testId',
          idQuiz: idQuiz,
          idQuestion: classicQuestions[indexQuestion].idQuestion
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
          idQuestion: classicQuestions[indexQuestion].idQuestion
        })
      );
    }
  };
  //#endregion
  const scoreColor = () => {
    if (scoreComparedToBestScore > 0) return 'green';
    else if (scoreComparedToBestScore === 0) return 'grey';
    else if (scoreComparedToBestScore < 0) return 'orange';
    else return 'grey';
  };
  //#region uesEffects
  useEffect(() => {
    dispatch(
      fetchQuestionsClassic({
        idUser: 'tempId',
        idQuiz: idQuiz
      })
    );
  }, [dispatch]);

  useEffect(() => {
    if (classicQuestions.length > 0) {
      setIsLoading(false);
      const counter = 0;
      setCountdown(counter);
    }
  }, [classicQuestions]);

  useEffect(() => {
    if (!isGuessPhase) {
      const timerInfo = {
        isTimer: classicQuestions[indexQuestion].timerEnabled,
        timerDuration: classicQuestions[indexQuestion].timerSeconds
        // timeUsed: classicQuestions[indexQuestion].timerEnabled ? 10 : ,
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
    }
  }, [classicSingleOrMultipleAnswerIds, classicTextAnswer]);
  //#endregion
  //#region RenderComponents

  //#endregion
  if (isLoading) {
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
  }

  if (countdown !== null) {
    return (
      <CountdownTimer seconds={countdown} onComplete={handleTimerComplete} />
    );
  }
  return (
    <Box>
      {/*Header*/}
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
                ? `+${scoreComparedToBestScore}`
                : scoreComparedToBestScore}{' '}
            </ComparedScore>
          </Box>
          <Box alignContent="end" flex={1}>
            <TotalScore variant="h1">{currentScore}</TotalScore>
          </Box>
        </BoxScore>
      </Box>
      {/*Question part*/}
      <BoxQuestion>
        {/* {classicQuestions[indexQuestion].image && ( */}
        <BoxIcon>
          <QuestionIcon
            src={classicQuestions[indexQuestion].image || europeBanner}
            alt="question_icon"
          />
        </BoxIcon>
        {/* )} */}

        <BoxQuestionSentence>
          <QuestionSentence variant="h3">
            {classicQuestions[indexQuestion].statement}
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
      {/*Answers part*/}
      {(currentQuestionType === QuestionTypeEnum.SimpleAnswer ||
        currentQuestionType === QuestionTypeEnum.MultipleAnswers) && (
        <SingleOrMultipleAnswers
          classicQuestions={classicQuestions}
          currentQuestionNumber={currentQuestionNumber}
          onAnswerSelect={handleSingleOrMultipleAnswerSelect}
          questionType={currentQuestionType}
          rightAnswerIds={classicSingleOrMultipleAnswerIds ?? []}
        />
      )}
      {currentQuestionType === QuestionTypeEnum.TextAnswer && (
        <TextAnswer
          currentQuestionNumber={currentQuestionNumber}
          onAnswerWritten={handleTextAnswerSelect}
          rightAnswer={classicTextAnswer}
        />
      )}

      {/*Validation part*/}
      <PrimaryButton
        size="large"
        fullWidth
        onClick={isGuessPhase ? handleValidateAnswer : handleNextQuestion}
        sx={{ paddingBlock: 2 }}
      >
        <Typography variant="button">
          {isGuessPhase
            ? answerIdsSelected.length === 0 && answerTextWritten === ''
              ? 'Passer la question'
              : 'Valider la réponse'
            : 'Passer à la question suivante'}
        </Typography>
      </PrimaryButton>
      <LeaveQuizDialog
        open={modalLeaveQuizOpen}
        onClose={handleContinueQuiz}
        onLeaveQuiz={handleLeaveQuiz}
      />
    </Box>
  );
};
export default QuizFlow;
