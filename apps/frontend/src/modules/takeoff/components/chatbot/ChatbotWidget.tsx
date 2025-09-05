'use client';

import React, { useCallback } from 'react';
import { ChatbotButton } from './ChatbotButton';
import { ChatbotWindow } from './ChatbotWindow';
import { ChatbotWidgetProps } from './types/chatbot-types';
import { useTakeoffStore } from '../../store/takeoff-store';

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  takeoffId,
  projectName,
}) => {
  const { chatbot, setChatbotOpen } = useTakeoffStore();

  const handleToggleChat = useCallback(() => {
    setChatbotOpen(!chatbot.isOpen);
  }, [chatbot.isOpen, setChatbotOpen]);

  const handleCloseChat = useCallback(() => {
    setChatbotOpen(false);
  }, [setChatbotOpen]);

  return (
    <>
      <ChatbotButton
        isOpen={chatbot.isOpen}
        onClick={handleToggleChat}
        hasUnreadMessages={false} // TODO: Implement unread message logic if needed
      />

      <ChatbotWindow
        isOpen={chatbot.isOpen}
        onClose={handleCloseChat}
        takeoffId={takeoffId}
        projectName={projectName}
      />
    </>
  );
};
