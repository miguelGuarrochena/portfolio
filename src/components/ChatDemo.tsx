'use client';

import { useEffect, useRef, useState } from 'react';
import { chat, type ChatStep } from '@/content/services';

type Message = { from: 'bot' | 'client'; text: string };
const first: Message[] = [{ from: 'bot', text: chat.start.says }];

/** Chat simulado: corre en la página y no envía nada. */
export function ChatDemo() {
  const [messages, setMessages] = useState(first);
  const [step, setStep] = useState<ChatStep>('start');
  const log = useRef<HTMLDivElement>(null);
  const replies = useRef<HTMLDivElement>(null);
  const { options } = chat[step];

  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages]);

  const go = (next: ChatStep, label?: string) => {
    setStep(next);
    setMessages(label ? [...messages, { from: 'client', text: label }, { from: 'bot', text: chat[next].says }] : first);
    // Los botones cambian: el foco queda en el grupo y no se pierde.
    replies.current?.focus({ preventScroll: true });
  };

  return (
    <div className="chat">
      <p className="chat-head"><strong>Peluquería Ejemplo</strong> Demostración</p>
      <div ref={log} className="chat-log" role="log" aria-label="Conversación de ejemplo" tabIndex={0}>
        {messages.map(({ from, text }, index) => (
          <p key={index} className={`bubble bubble-${from}`}>
            <span className="sr-only">{from === 'bot' ? 'Bot: ' : 'Vos: '}</span>{text}
          </p>
        ))}
      </div>
      <div ref={replies} className="chat-replies" role="group" aria-label="Respuestas para elegir" tabIndex={-1}>
        {options.map(({ label, to }) => (
          <button key={label} type="button" onClick={() => go(to, label)}>{label}</button>
        ))}
        {options.length === 0 && <button type="button" onClick={() => go('start')}>Empezar de nuevo</button>}
      </div>
    </div>
  );
}
