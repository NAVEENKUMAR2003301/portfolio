import { useMemo } from 'react';

export function useExperience(startDate) {
  return useMemo(() => {
    if (!startDate) return null;
    const start = new Date(startDate);
    const now = new Date();

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    if (now.getDate() < start.getDate()) months -= 1;
    if (months < 0) { years -= 1; months += 12; }

    return { years, months, totalMonths: years * 12 + months };
  }, [startDate]);
}