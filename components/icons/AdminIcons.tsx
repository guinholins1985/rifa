import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  fill: "none",
  stroke: "currentColor",
  viewBox: "0 0 24 24",
  xmlns: "http://www.w3.org/2000/svg"
};

const pathProps = {
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeWidth: 2
};

export const CurrencyDollarIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8v1m0 8v1m0-6v.01M12 19.5a7.5 7.5 0 100-15 7.5 7.5 0 000 15z" /></svg>
);
export const TicketIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M15 5v2m0 4v2m0 4v2M5 5a2 2 0 00-2 2v3a2 2 0 110 4v3a2 2 0 002 2h14a2 2 0 002-2v-3a2 2 0 110-4V7a2 2 0 00-2-2H5z" /></svg>
);
export const UsersIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M15 21a6 6 0 00-9-5.197M15 11a4 4 0 110-5.292" /></svg>
);
export const ChartBarIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
);
export const PlusIcon: React.FC = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path {...pathProps} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>
);
export const DotsVerticalIcon: React.FC = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" /></svg>
);
export const HomeIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
);
export const GiftIcon: React.FC = () => (
  <svg {...iconProps}><path {...pathProps} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V6a2 2 0 10-2 2h2zm0 0h2.586a1 1 0 01.707.293l2.414 2.414a1 1 0 01.293.707V16.5a1 1 0 01-1 1h-1.5m-3 0h-2.586a1 1 0 01-.707-.293l-2.414-2.414a1 1 0 01-.293-.707V11.5a1 1 0 011-1h1.5m3 0h-3" /></svg>
);
export const ClipboardListIcon: React.FC = () => (
    <svg {...iconProps}><path {...pathProps} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
);
export const QuestionMarkCircleIcon: React.FC = () => (
    <svg {...iconProps}><path {...pathProps} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.79 4 4s-1.79 4-4 4-4-1.79-4-4c0-1.193.4-2.28 1.074-3.093l-1.074-1.074zm0 0a2.5 2.5 0 115 0 2.5 2.5 0 01-5 0z" /></svg>
);
export const ChatAlt2Icon: React.FC = () => (
    <svg {...iconProps}><path {...pathProps} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a2 2 0 01-2-2V7a2 2 0 012-2h2m6 0a2 2 0 00-2-2H9a2 2 0 00-2 2v10a2 2 0 002 2h2l4 4v-4h2a2 2 0 002-2V10a2 2 0 00-2-2z" /></svg>
);
export const MailIcon: React.FC = () => (
    <svg {...iconProps}><path {...pathProps} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
);
export const LogoutIcon: React.FC = () => (
    <svg {...iconProps}><path {...pathProps} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
);
