import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './style.scss';

export function Survey() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="post-survey-container">
      <h3>Vielen Dank für Ihre Teilnahme!</h3>
      <p>Sie haben den Pretest abgeschlossen. Jetzt können Sie entscheiden, wie es weitergeht.</p>
      <p>
        Hinter der einen Tür befinden sich <strong>theoretische Inhalte</strong>, hinter der anderen eine{' '}
        <strong>Übungsplattform</strong> sowie theoretische Inhalte.
      </p>

      <div className="choices">
        <div className="box" onClick={() => navigate('/theory')}>
          <span></span>
          <div className="content">
            <h2>Theoretische Inhalte</h2>
          </div>
        </div>

        <div className="box" onClick={() => setShowModal(true)}>
          <span></span>
          <div className="content">
            <h2>Theorie + Übungsplattform</h2>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Hinweis zum Ablauf</h2>
            <p>
              Bitte lesen Sie zuerst das <strong>Theoriedokument</strong> gründlich durch. Danach können Sie mit den
              geführten Übungen auf der Übungsplattform fortfahren.
            </p>
            <div className="modal-actions">
              <a href="/theoriepraxis" className="modal-button">Theorie ansehen</a>
              <a href="/praxis" className="modal-button">Zur Übungsplattform</a>
            </div>
            <button className="modal-close" onClick={() => setShowModal(false)}>Schließen</button>
          </div>
        </div>
      )}
    </div>
  );
}
