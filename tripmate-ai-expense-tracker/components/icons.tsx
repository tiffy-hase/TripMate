
import React from 'react';
import { ExpenseCategory } from '../types';

export const PlusIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
  </svg>
);

export const XMarkIcon: React.FC<{className?: string}> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
  </svg>
);

export const SparklesIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className || "w-6 h-6"}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456Z" />
    </svg>
);

const CategoryIcon: React.FC<{ category: ExpenseCategory, className?: string }> = ({ category, className }) => {
  const iconClass = className || "w-6 h-6";
  switch (category) {
    case ExpenseCategory.FOOD:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a12.022 12.022 0 0 0-5.84 0m5.84 0a11.953 11.953 0 0 1-2.62 3.31m-2.62-3.31a11.953 11.953 0 0 0-2.62 3.31M12 2.25a12.022 12.022 0 0 0-5.84 2.56M12 2.25a12.022 12.022 0 0 1 5.84 2.56m-5.84 0a12.022 12.022 0 0 1-5.84-2.56m0 2.56a11.953 11.953 0 0 1 2.62-3.31m2.62 3.31a11.953 11.953 0 0 0 2.62-3.31" /></svg>;
    case ExpenseCategory.TRANSPORT:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75 3 12m0 0 3.75-3.75M3 12h18" /></svg>;
    case ExpenseCategory.ACCOMMODATION:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" /></svg>;
    case ExpenseCategory.ACTIVITIES:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M12.75 3.03v.568c0 .334.148.65.405.864l1.068.89c.442.369.535 1.01.216 1.49l-.51.766a2.25 2.25 0 0 1-1.161.886l-.143.048a1.107 1.107 0 0 0-.57 1.664l.369.555a1.125 1.125 0 0 1-.162 1.605l-1.09.892a2.25 2.25 0 0 0-1.583 1.957v.19c0 .487.313.94.771 1.117a2.25 2.25 0 0 1-.217 1.558l-2.12 2.12a1.125 1.125 0 0 0-.317 1.085l.53 1.838a1.125 1.125 0 0 1-.364 1.258l-.83 1.107a2.25 2.25 0 0 0-.217 2.003l.217.433a1.125 1.125 0 0 1-.41 1.442l-1.086.814a2.25 2.25 0 0 0-.962.445l-.433.217a1.125 1.125 0 0 1-1.442-.41l-.814-1.086a2.25 2.25 0 0 0-.445-.962l-.217-.433a1.125 1.125 0 0 1 .41-1.442l1.086-.814a2.25 2.25 0 0 0 .962-.445l.433-.217a1.125 1.125 0 0 1 1.442.41l.814 1.086a2.25 2.25 0 0 0 2.003.217l1.107-.83a1.125 1.125 0 0 1 1.258-.364l1.838.53a1.125 1.125 0 0 0 1.085-.317l2.12-2.12a2.25 2.25 0 0 1 1.558-.217c.532.158.94.63.771 1.117v.19a2.25 2.25 0 0 0 1.957 1.583l.892-1.09a1.125 1.125 0 0 1 1.605-.162l.555.369a1.107 1.107 0 0 0 1.664-.57l.048-.143a2.25 2.25 0 0 1 .886-1.161l.766-.51a1.125 1.125 0 0 0 .216-1.49l-.89-1.068a1.125 1.125 0 0 1 .864-.405v-.568a12.006 12.006 0 0 0-3.421-2.094l-.34.34a1.125 1.125 0 0 1-1.591 0l-1.06-1.061a1.125 1.125 0 0 0-1.591 0l-1.06 1.061a1.125 1.125 0 0 1-1.591 0l-1.06-1.061a1.125 1.125 0 0 0-1.591 0l-1.06 1.061a1.125 1.125 0 0 1-1.591 0L5.58 4.72a12.006 12.006 0 0 0-2.094 3.421h.568c.334 0 .65.148.864.405l.89.1068a1.125 1.125 0 0 0 1.49.216l.766-.51a2.25 2.25 0 0 1 1.161-.886l.143-.048a1.107 1.107 0 0 0 1.664.57l.555-.369a1.125 1.125 0 0 1 1.605.162l1.09.892a2.25 2.25 0 0 0 1.583-1.957v-.19c0-.487-.313-.94-.771-1.117a2.25 2.25 0 0 1 .217-1.558l2.12-2.12a1.125 1.125 0 0 0 .317-1.085l-.53-1.838a1.125 1.125 0 0 1 .364-1.258l.83-1.107a2.25 2.25 0 0 0 .217-2.003l-.217-.433a1.125 1.125 0 0 1 .41-1.442l1.086-.814a2.25 2.25 0 0 0 .962-.445l.433-.217a1.125 1.125 0 0 1 1.442.41l.814 1.086a2.25 2.25 0 0 0 2.003-.217l1.107.83a1.125 1.125 0 0 1 1.258.364l1.838-.53a1.125 1.125 0 0 0 1.085.317l2.12 2.12a2.25 2.25 0 0 1 1.558.217.532.158.94.63.771-1.117v-.19a2.25 2.25 0 0 0-1.957-1.583l-.892 1.09a1.125 1.125 0 0 1-1.605.162l-.555-.369a1.107 1.107 0 0 0-1.664.57l-.048.143a2.25 2.25 0 0 1-.886 1.161l-.766.51a1.125 1.125 0 0 0-.216 1.49l.89 1.068a1.125 1.125 0 0 1-.864.405v.568a12.006 12.006 0 0 0 3.421 2.094l.34-.34a1.125 1.125 0 0 1 1.591 0l1.06 1.061a1.125 1.125 0 0 0 1.591 0l1.06-1.061a1.125 1.125 0 0 1 1.591 0l1.06 1.061a1.125 1.125 0 0 0 1.591 0l1.06-1.061a1.125 1.125 0 0 1 1.591 0l1.414 1.414a12.006 12.006 0 0 0 2.094-3.421Z" /></svg>;
    case ExpenseCategory.SHOPPING:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 1 0-7.5 0v4.5m11.356-1.993 1.263 12c.07.658-.463 1.243-1.119 1.243H4.25a1.125 1.125 0 0 1-1.12-1.243l1.264-12A1.125 1.125 0 0 1 5.513 7.5h12.974c.576 0 1.059.435 1.119 1.007Z" /></svg>;
    default:
      return <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={iconClass}><path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 0 1 1.37.49l1.296 2.247a1.125 1.125 0 0 1-.26 1.431l-1.003.827c-.293.24-.438.613-.438.995a6.44 6.44 0 0 1 0 .255c0 .382.145.755.438.995l1.003.827c.48.398.587 1.08.26 1.431l-1.296 2.247a1.125 1.125 0 0 1-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.075.124a6.57 6.57 0 0 1-.22.127c-.331.183-.581.495-.644.87l-.213 1.281c-.09.543-.56.94-1.11.94h-2.593c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 0 1-.22-.127c-.324-.196-.72-.257-1.075-.124l-1.217.456a1.125 1.125 0 0 1-1.37-.49l-1.296-2.247a1.125 1.125 0 0 1 .26-1.431l1.004-.827c.292-.24.437-.613.437-.995a6.44 6.44 0 0 1 0-.255c0-.382-.145-.755-.437-.995l-1.004-.827a1.125 1.125 0 0 1-.26-1.431l1.296-2.247a1.125 1.125 0 0 1 1.37-.49l1.217.456c.355.133.75.072 1.075-.124a6.57 6.57 0 0 1 .22-.127c.331-.183.581-.495.644-.87l.213-1.281Z" /></svg>;
  }
};

export default CategoryIcon;

