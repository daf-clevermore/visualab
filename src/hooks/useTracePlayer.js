import { useState, useEffect, useCallback } from 'react';

const baseDelayMs = 1100;

export function useTracePlayer(frames = [], defaultSpeed = 1) {
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(defaultSpeed);

  const totalSteps = frames.length;

  useEffect(() => {
    setCurrentStep(0);
    setIsPlaying(false);
  }, [frames]);

  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) {
      return undefined;
    }

    const delayMs = Math.round(baseDelayMs / speed);
    const timerId = window.setInterval(() => {
      setCurrentStep((prevStep) => {
        if (prevStep >= totalSteps - 1) {
          setIsPlaying(false);
          return prevStep;
        }
        return prevStep + 1;
      });
    }, delayMs);

    return () => window.clearInterval(timerId);
  }, [isPlaying, speed, totalSteps]);

  const reset = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep(0);
  }, []);

  const stepForward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prevStep) => Math.min(prevStep + 1, Math.max(totalSteps - 1, 0)));
  }, [totalSteps]);

  const stepBackward = useCallback(() => {
    setIsPlaying(false);
    setCurrentStep((prevStep) => Math.max(prevStep - 1, 0));
  }, []);

  const togglePlay = useCallback(() => {
    if (totalSteps <= 1) return;
    setIsPlaying((prevPlaying) => {
      if (!prevPlaying && currentStep >= totalSteps - 1) {
        setCurrentStep(0);
        return true;
      }
      return !prevPlaying;
    });
  }, [currentStep, totalSteps]);

  const pause = useCallback(() => {
    setIsPlaying(false);
  }, []);

  const jumpToStep = useCallback(
    (stepIndex) => {
      setIsPlaying(false);
      const safeIndex = Math.max(0, Math.min(stepIndex, Math.max(totalSteps - 1, 0)));
      setCurrentStep(safeIndex);
    },
    [totalSteps]
  );

  const safeStep = Math.min(currentStep, Math.max(totalSteps - 1, 0));
  const currentFrame = frames[safeStep] || null;
  const previousFrame = safeStep > 0 ? frames[safeStep - 1] : null;

  return {
    currentStep: safeStep,
    currentFrame,
    previousFrame,
    totalSteps,
    isPlaying,
    speed,
    setSpeed,
    togglePlay,
    pause,
    stepForward,
    stepBackward,
    reset,
    jumpToStep,
  };
}
