import React from 'react';
import { ExternalLink } from 'lucide-react';
import { assetsConfig } from '../config/assetsConfig';
import { RULES_PDF_URL } from '../config/siteConfig';

export default function RulesQrCard() {
  const pdfUrl = typeof RULES_PDF_URL === 'string' ? RULES_PDF_URL.trim() : '';

  return (
    <div className="rules-qr-wrap">
      <div className="rules-qr-card fractured-glass-card">
        <p className="rules-qr-eyebrow">Official Rulebook</p>

        <div className="rules-qr-frame">
          <span className="rules-qr-corner rules-qr-corner--tl" aria-hidden="true" />
          <span className="rules-qr-corner rules-qr-corner--tr" aria-hidden="true" />
          <span className="rules-qr-corner rules-qr-corner--bl" aria-hidden="true" />
          <span className="rules-qr-corner rules-qr-corner--br" aria-hidden="true" />

          <div className="rules-qr-plate">
            <img
              src={assetsConfig.rulesQr.src}
              alt={assetsConfig.rulesQr.alt}
              width={assetsConfig.rulesQr.width}
              height={assetsConfig.rulesQr.height}
              className="rules-qr-img"
              decoding="async"
            />
            <span className="rules-qr-scanline" aria-hidden="true" />
          </div>
        </div>

        <h3 className="rules-qr-heading">Scan to view the Rules PDF</h3>
        <p className="rules-qr-helper">
          Point your phone camera at the QR code to open the complete rules and guidelines.
        </p>

        {pdfUrl && (
          <a
            href={pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rules-qr-btn"
          >
            <span>Open Rules PDF</span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}
