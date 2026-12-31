'use client'

import React, { useEffect } from 'react'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('[Global Root Error Boundary]:', error)
  }, [error])

  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <title>Temporary Service Interruption | Ankur Narula Ministries</title>
        <link rel="icon" href="/favicon.ico?v=anm1" />
      </head>
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          backgroundColor: '#fdfbf3',
          color: '#0b0c1c',
          fontFamily:
            "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
        }}
      >
        <div
          style={{
            maxWidth: '580px',
            width: '100%',
            background: 'linear-gradient(135deg, #0b0c1c 0%, #102644 50%, #0b0c1c 100%)',
            color: '#ffffff',
            borderRadius: '24px',
            border: '1px solid rgba(239, 191, 4, 0.4)',
            boxShadow: '0 24px 50px rgba(11, 12, 28, 0.22)',
            overflow: 'hidden',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              height: '6px',
              background: 'linear-gradient(90deg, #b8860b 0%, #fbd249 50%, #b8860b 100%)',
            }}
          />
          <div style={{ padding: '40px 32px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/avm_church_logo.webp"
              alt="Ankur Narula Ministries"
              width={84}
              height={84}
              style={{ width: '84px', height: '84px', objectFit: 'contain', marginBottom: '16px' }}
            />
            <div
              style={{
                display: 'inline-block',
                padding: '4px 14px',
                borderRadius: '999px',
                backgroundColor: 'rgba(239, 191, 4, 0.16)',
                border: '1px solid rgba(239, 191, 4, 0.45)',
                color: '#fbd249',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
                marginBottom: '16px',
              }}
            >
              Ankur Narula Ministries
            </div>

            <h1
              style={{
                fontFamily: "Georgia, 'Times New Roman', serif",
                fontSize: '28px',
                lineHeight: 1.25,
                margin: '0 0 14px 0',
              }}
            >
              We Are Restoring Your Connection
            </h1>

            <p
              style={{
                fontSize: '15px',
                lineHeight: 1.6,
                color: '#cbd5e1',
                margin: '0 auto 24px auto',
                maxWidth: '440px',
              }}
            >
              An unexpected error occurred while rendering this view. Please try reloading the page
              or return to our main portal.
            </p>

            {error?.digest && (
              <p style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '20px' }}>
                Reference ID: {error.digest}
              </p>
            )}

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '12px',
                justifyContent: 'center',
              }}
            >
              <button
                type="button"
                onClick={() => reset()}
                style={{
                  padding: '12px 28px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'linear-gradient(90deg, #d4af37, #efbf04, #d4af37)',
                  color: '#0b0c1c',
                  fontWeight: 700,
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                Try Again
              </button>

              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/"
                style={{
                  padding: '12px 28px',
                  borderRadius: '999px',
                  border: '1px solid rgba(255,255,255,0.28)',
                  backgroundColor: 'rgba(255,255,255,0.08)',
                  color: '#ffffff',
                  fontWeight: 600,
                  fontSize: '14px',
                  textDecoration: 'none',
                }}
              >
                Return to Homepage
              </a>
            </div>

            <p style={{ marginTop: '28px', fontSize: '12px', color: '#94a3b8' }}>
              Helpline: 0181-520-7777 &nbsp;•&nbsp; info@ankurnarula.org
            </p>
          </div>
        </div>
      </body>
    </html>
  )
}
