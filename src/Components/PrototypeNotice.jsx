import { useEffect, useRef, useState } from "react";

const STORAGE_KEY = "prototype-notice:webstore";
const GITHUB_URL = "https://github.com/SriGobu";
const LINKEDIN_URL = "https://www.linkedin.com/in/srigobu";
const PORTFOLIO_URL = "";
const EMAIL = "srigobu247@gmail.com";

export default function PrototypeNotice() {
  const dialogRef = useRef(null);
  const gotItRef = useRef(null);
  const [visible, setVisible] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== "1";
    } catch {
      return true;
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // Ignore storage errors in restricted environments
    }
    if (dialogRef.current?.open) {
      dialogRef.current.close();
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!dialog.open) {
      dialog.showModal();
    }
    gotItRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
      if (dialog.open) {
        dialog.close();
      }
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <>
      <style>{`
        .pn-card {
          position: fixed;
          top: 48px;
          left: 50%;
          transform: translateX(-50%);
          margin: 0;
          z-index: 9999;
          max-width: 420px;
          width: calc(100% - 32px);
          background-color: #F4EEE2;
          color: #2B2A2D;
          border: 1px solid #D9C3A0;
          border-top: 3px solid #B5362A;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.45);
          padding: 16px 18px;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
          line-height: 1.5;
          box-sizing: border-box;
          text-align: left;
        }
        .pn-card::backdrop {
          background: rgba(0, 0, 0, 0.55);
        }
        @media (max-width: 479px) {
          .pn-card {
            top: 12px;
            width: calc(100% - 24px);
            max-width: none;
          }
        }
        .pn-close {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 32px;
          height: 32px;
          padding: 0;
          border: none;
          border-radius: 6px;
          background: transparent;
          color: #5E564A;
          cursor: pointer;
          flex-shrink: 0;
          transition: color 0.15s ease, background-color 0.15s ease;
        }
        .pn-close:hover,
        .pn-close:focus-visible {
          color: #B5362A;
          background-color: rgba(181, 54, 42, 0.1);
          outline: none;
        }
        .pn-gotit {
          background-color: #B5362A;
          color: #FFF8EC;
          border: none;
          border-radius: 999px;
          padding: 6px 14px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background-color 0.15s ease, transform 0.1s ease;
        }
        .pn-gotit:hover,
        .pn-gotit:focus-visible {
          background-color: #9E2C21;
          outline: 2px solid #B5362A;
          outline-offset: 2px;
        }
        .pn-icon-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 6px;
          color: #3F5F80;
          text-decoration: none;
          transition: color 0.15s ease, background-color 0.15s ease;
        }
        .pn-icon-link:hover,
        .pn-icon-link:focus-visible {
          color: #B5362A;
          background-color: rgba(181, 54, 42, 0.1);
          outline: none;
        }
        .pn-icon-disabled {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 34px;
          height: 34px;
          border-radius: 6px;
          color: #3F5F80;
          opacity: 0.35;
          cursor: not-allowed;
        }
      `}</style>
      <dialog
        ref={dialogRef}
        className="pn-card"
        aria-modal="true"
        aria-labelledby="pn-title"
        aria-describedby="pn-body"
        onCancel={(e) => {
          e.preventDefault();
          dismiss();
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
            marginBottom: "8px",
          }}
        >
          <h2
            id="pn-title"
            style={{
              margin: 0,
              fontSize: "15px",
              fontWeight: 700,
              color: "#B5362A",
              letterSpacing: "0.01em",
            }}
          >
            Personal Project
          </h2>
          <button
            type="button"
            className="pn-close"
            onClick={dismiss}
            aria-label="Close notice"
            title="Close"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <p
          id="pn-body"
          style={{
            margin: "0 0 14px 0",
            fontSize: "13.5px",
            color: "#2B2A2D",
          }}
        >
          I designed and developed WebStore, a platform where users discover and
          review websites, developers publish them, and admins manage it all.
          This demo uses sample data.
        </p>

        <div
          style={{
            borderTop: "1px solid #D9C3A0",
            paddingTop: "12px",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "12px", color: "#5E564A", fontWeight: 500 }}>
              Srigobu · Full Stack Developer
            </span>
            <button ref={gotItRef} type="button" className="pn-gotit" onClick={dismiss}>
              Got it
            </button>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "4px", marginLeft: "-6px" }}>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="pn-icon-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="pn-icon-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
              </svg>
            </a>

            {PORTFOLIO_URL ? (
              <a
                href={PORTFOLIO_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Portfolio"
                title="Portfolio"
                className="pn-icon-link"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </a>
            ) : (
              <span
                aria-label="Portfolio (coming soon)"
                title="Portfolio (coming soon)"
                aria-disabled="true"
                className="pn-icon-disabled"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <line x1="2" y1="12" x2="22" y2="12" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </span>
            )}

            <a
              href={`mailto:${EMAIL}`}
              aria-label="Email"
              title="Email"
              className="pn-icon-link"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </a>
          </div>
        </div>
      </dialog>
    </>
  );
}
