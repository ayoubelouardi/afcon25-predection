"use client";

export default function Footer() {
    return (
        <footer>
            <div className="footer-content">
                <div className="ad-placeholder">
                    {/* Ad Placeholder requested in spec */}
                    <span>📢 Ad Banner Space</span>
                </div>

                <div className="legal">
                    <p><strong>Disclaimer:</strong> This app is for entertainment only. No real money betting required or allowed.</p>
                    <p>© 2026 AFCON Predictor. Unofficial Fan App.</p>
                </div>
            </div>

            <style jsx>{`
        footer {
          margin-top: auto;
          padding: var(--space-xl) var(--space-md);
          background: var(--card-bg);
          border-top: 1px solid var(--border-color);
          text-align: center;
          font-size: 0.85rem;
          color: var(--text-color);
          opacity: 0.8;
        }
        
        .ad-placeholder {
            background: rgba(0,0,0,0.05);
            padding: 20px;
            margin-bottom: 20px;
            border-radius: 8px;
            border: 1px dashed var(--border-color);
        }
        
        .legal p {
            margin-bottom: 4px;
        }
      `}</style>
        </footer>
    );
}
