
import React from 'react';
import { useCountdown } from '../hooks/useCountdown';

interface CountdownProps {
  targetDate: Date;
}

const CountdownDisplay: React.FC<{ value: number; type: string }> = ({ value, type }) => (
    <div className="flex flex-col items-center justify-center bg-base-200 p-4 rounded-lg w-24 shadow-inner">
        <span className="text-4xl font-bold text-primary">{value.toString().padStart(2, '0')}</span>
        <span className="text-sm uppercase tracking-widest text-text-secondary">{type}</span>
    </div>
);

const Countdown: React.FC<CountdownProps> = ({ targetDate }) => {
  const { days, hours, minutes, seconds } = useCountdown(targetDate);

  return (
    <div className="flex flex-col items-center lg:items-start">
        <h3 className="text-lg font-semibold mb-4 text-text-primary">A rifa termina em:</h3>
        <div className="flex justify-center space-x-4">
            <CountdownDisplay value={days} type="Dias" />
            <CountdownDisplay value={hours} type="Horas" />
            <CountdownDisplay value={minutes} type="Minutos" />
            <CountdownDisplay value={seconds} type="Segundos" />
        </div>
    </div>
  );
};

export default Countdown;