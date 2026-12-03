import { useEffect, useState } from 'react';
import Description from '../Description/Description.jsx';
import Feedback from '../Feedback/Feedback.jsx';
import Notification from '../Notification/Notification.jsx';
import Options from '../Options/Options.jsx';
import css from './App.module.css';

const STORAGE_KEY = 'feedback';

const initialFeedback = {
  good: 0,
  neutral: 0,
  bad: 0,
};

const getSavedFeedback = () => {
  try {
    const savedFeedback = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...initialFeedback, ...savedFeedback };
  } catch {
    return initialFeedback;
  }
};

const App = () => {
  const [feedback, setFeedback] = useState(getSavedFeedback);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(feedback));
  }, [feedback]);

  const updateFeedback = feedbackType => {
    setFeedback(prevFeedback => ({
      ...prevFeedback,
      [feedbackType]: prevFeedback[feedbackType] + 1,
    }));
  };

  const resetFeedback = () => {
    setFeedback(initialFeedback);
  };

  const { good, neutral, bad } = feedback;
  const totalFeedback = good + neutral + bad;
  const positiveFeedback = Math.round((good / totalFeedback) * 100);

  return (
    <div className={css.container}>
      <Description />
      <Options
        updateFeedback={updateFeedback}
        resetFeedback={resetFeedback}
        totalFeedback={totalFeedback}
      />
      {totalFeedback > 0 ? (
        <Feedback
          good={good}
          neutral={neutral}
          bad={bad}
          totalFeedback={totalFeedback}
          positiveFeedback={positiveFeedback}
        />
      ) : (
        <Notification />
      )}
    </div>
  );
};

export default App;
