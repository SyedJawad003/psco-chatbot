"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const PLACEHOLDER_CHAT_API_URL =
  "https://your-vercel-api.vercel.app/api/psco-chat";

function renderMessage(content: string) {
  const parts = content.split(
    /(\[[^\]]+\]\((?:\/(?!\/)[^)\s]*|https:\/\/[^)\s]*)\))/g,
  );

  return parts.map((part, index) => {
    const match = /^\[([^\]]+)\]\((\/(?!\/)[^)\s]*|https:\/\/[^)\s]*)\)$/.exec(part);
    if (!match) return part;
    const [, label, href] = match;

    return href.startsWith("/") ? (
      <Link href={href} key={index}>{label}</Link>
    ) : (
      <a href={href} key={index} target="_blank" rel="noreferrer">{label}</a>
    );
  });
}

export function PscoChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading, isOpen]);

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const content = input.trim();
    if (!content || isLoading) return;

    const endpoint = process.env.NEXT_PUBLIC_CHAT_API_URL?.trim();
    if (!endpoint || endpoint === PLACEHOLDER_CHAT_API_URL) {
      setError("PSCO chat is not connected yet. Please contact info@psco.com.pk.");
      return;
    }

    const nextMessages = [...messages, { role: "user" as const, content }];
    setMessages(nextMessages);
    setInput("");
    setError("");
    setIsLoading(true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 45000);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-10) }),
        signal: controller.signal,
      });
      const result: unknown = await response.json();

      if (!response.ok) {
        const message =
          typeof result === "object" && result !== null && "error" in result &&
          typeof result.error === "string"
            ? result.error
            : "The chat service could not answer right now. Please try again.";
        throw new Error(message);
      }

      if (
        typeof result !== "object" ||
        result === null ||
        !("reply" in result) ||
        typeof result.reply !== "string" ||
        !result.reply.trim()
      ) {
        throw new Error("The chat service returned an invalid response. Please try again.");
      }

      const reply = result.reply;
      setMessages((current) => [
        ...current,
        { role: "assistant", content: reply },
      ]);
    } catch (requestError) {
      setError(
        requestError instanceof Error && requestError.name === "AbortError"
          ? "The response took too long. Please try again."
          : requestError instanceof Error
            ? requestError.message
            : "The chat service could not be reached. Please try again.",
      );
    } finally {
      window.clearTimeout(timeoutId);
      setIsLoading(false);
    }
  }

  function handleInputKeyDown(event: KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form?.requestSubmit();
    }
  }

  return (
    <div
      className="psco-chat-widget"
      onKeyDown={(event) => {
        if (event.key === "Escape") setIsOpen(false);
      }}
    >
      {isOpen && (
        <section
          id="psco-chat-panel"
          className="psco-chat-panel"
          role="dialog"
          aria-modal="false"
          aria-labelledby="psco-chat-title"
        >
          <header className="psco-chat-header">
            <span className="psco-chat-avatar" aria-hidden="true">P</span>
            <div>
              <h2 id="psco-chat-title">PSCO Assistant</h2>
              <p>Ask about PSCO, membership, and events</p>
            </div>
            <button
              className="psco-chat-close"
              type="button"
              aria-label="Close chat"
              onClick={() => setIsOpen(false)}
            >
              ×
            </button>
          </header>

          <div className="psco-chat-messages" aria-live="polite">
            {messages.length === 0 && (
              <article className="psco-chat-message is-assistant">
                Hello! I can help with information published on the PSCO website,
                including membership, events, and registration contacts. What
                would you like to know?
              </article>
            )}
            {messages.map((message, index) => (
              <article
                className={`psco-chat-message is-${message.role}`}
                key={`${message.role}-${index}`}
              >
                {renderMessage(message.content)}
              </article>
            ))}
            {isLoading && (
              <article className="psco-chat-message is-assistant" aria-label="Assistant is typing">
                <span className="psco-chat-typing" aria-hidden="true">•••</span>
              </article>
            )}
            <div ref={messagesEndRef} />
          </div>

          {error && <p className="psco-chat-error" role="alert">{error}</p>}

          <form className="psco-chat-form" onSubmit={sendMessage}>
            <label className="psco-chat-input-label" htmlFor="psco-chat-input">
              Your message
            </label>
            <textarea
              id="psco-chat-input"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              onKeyDown={handleInputKeyDown}
              placeholder="Ask a question..."
              maxLength={2000}
              rows={2}
              disabled={isLoading}
              required
            />
            <button
              className="psco-chat-send"
              type="submit"
              disabled={isLoading || !input.trim()}
              aria-label="Send message"
            >
              {isLoading ? "Sending..." : "Send"}
              <span aria-hidden="true">↗</span>
            </button>
          </form>
          <p className="psco-chat-disclaimer">
            Website information only. For medical advice, consult a qualified professional.
          </p>
        </section>
      )}

      <button
        className="psco-chat-launcher"
        type="button"
        aria-expanded={isOpen}
        aria-controls="psco-chat-panel"
        onClick={() => setIsOpen((open) => !open)}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M5 5.75A2.75 2.75 0 0 1 7.75 3h8.5A2.75 2.75 0 0 1 19 5.75v6.5A2.75 2.75 0 0 1 16.25 15H11l-4.5 4v-4.12A2.75 2.75 0 0 1 5 12.25z" />
          <path d="M8.5 8.5h7m-7 3h4.5" />
        </svg>
        <span>{isOpen ? "Close chat" : "Chat with PSCO"}</span>
      </button>
    </div>
  );
}
