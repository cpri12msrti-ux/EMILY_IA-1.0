
import { useState, useRef, useEffect, useCallback } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';
import type { Message } from '../types';

const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const chatRef = useRef<Chat | null>(null);

  useEffect(() => {
    try {
      if (!process.env.API_KEY) {
        setError("La API_KEY no está configurada. Por favor, configúrala para usar el chat.");
        return;
      }
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      chatRef.current = ai.chats.create({
        model: 'gemini-2.5-flash-lite',
        config: {
          systemInstruction: "You are Emily, a friendly and helpful AI assistant. Your responses should be helpful and concise. You must always identify yourself as Emily when asked. All your responses must be in Spanish.",
        },
      });
      setMessages([{ role: 'model', content: "¡Hola! Soy Emily. ¿Cómo puedo ayudarte hoy?" }]);
    } catch (e: any) {
      setError(e.message || "No se pudo inicializar el servicio de chat.");
      console.error(e);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sendMessage = useCallback(async (userMessage: string) => {
    if (!chatRef.current) {
      setError("El chat no está inicializado.");
      return;
    }

    setIsLoading(true);
    setError(null);

    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setMessages(prev => [...prev, { role: 'model', content: '' }]);

    try {
      const stream = await chatRef.current.sendMessageStream({ message: userMessage });

      for await (const chunk of stream) {
        const chunkText = chunk.text;
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.role === 'model') {
            lastMessage.content += chunkText;
          }
          return newMessages;
        });
      }
    } catch (e: any) {
      const errorMessage = "Lo siento, encontré un error. Por favor, inténtalo de nuevo.";
      setError(errorMessage);
       setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          if (lastMessage && lastMessage.role === 'model' && lastMessage.content === '') {
             lastMessage.content = errorMessage;
          }
          return newMessages;
        });
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { messages, sendMessage, isLoading, error };
};

export default useChat;