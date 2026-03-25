import React, { useEffect, useState } from "react";

export default function Timer({ timerFlag, uploadRefresh, uploadState }) {
  const [countDown, setCountDown] = useState(0);
  const [runTimer, setRunTimer] = useState(false);

  useEffect(() => {
    timerFlag ? togglerTimer() : "";
  }, []);

  useEffect(() => {
    let timerId;
    if (runTimer) {
      setCountDown(60 * 10);
      timerId = setInterval(() => {
        setCountDown((countDown) => countDown - 1);
      }, 1000);
    } else {
      clearInterval(timerId);
    }

    return () => {
      clearInterval(timerId);
    };
  }, [runTimer]);

  useEffect(() => {
    if (countDown < 0 && runTimer) {
      uploadRefresh(!uploadState);
      setRunTimer(false);
      setCountDown(0);
    }
  }, [countDown, runTimer]);

  const togglerTimer = () => setRunTimer((t) => !t);

  const seconds = String(countDown % 60).padStart(2, 0);
  const minutes = String(Math.floor(countDown / 60)).padStart(2, 0);

  return (
    <div>
      <div>
        Please Wait, Image Will be Generated in : {minutes}:{seconds}
      </div>
    </div>
  );
}
