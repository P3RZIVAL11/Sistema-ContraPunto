import React from "react";
import "../styles/Modal.css"; // Estilos separados

export default function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>✖</button>
        {children}
      </div>
    </div>
  );
}


 {/*<Modal isOpen={isWhatsappOpen} onClose={() => setIsWhatsappOpen(false)}>
        <h2 style={{ marginBottom: "10px" }}>Enviar mensaje por WhatsApp</h2>

        <p style={{ fontSize: "15px" }}>Este es el mensaje que se enviará:</p>

        <textarea
          readOnly
          value={whatsappMessage}
          style={{
            width: "100%",
            height: "70px",
            marginTop: "5px",
            marginBottom: "10px",
            resize: "none",
            padding: "6px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <p style={{ fontSize: "14px", color: "#555", marginBottom: "15px" }}>
          📎 <b>Instrucciones:</b><br />
          Por favor, adjunta manualmente la <b>imagen que usaste en el visor</b> y, de forma opcional,
          una <b>captura de pantalla del modelo</b> antes de enviar el mensaje por WhatsApp.
        </p>

        <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
          <button
            className="send-button"
            style={{
              backgroundColor: "#25D366",
              color: "white",
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
            onClick={() => {
              const mensajeCodificado = encodeURIComponent(whatsappMessage);
              const link = `https://api.whatsapp.com/send?phone=522381111160&text=${mensajeCodificado}`;
              window.open(link, "_blank");
              setIsWhatsappOpen(false);
            }}
          >
            Enviar
          </button>

          <button
            className="cancel-button"
            style={{
              backgroundColor: "#ccc",
              color: "#333",
              padding: "8px 14px",
              borderRadius: "6px",
              border: "none",
              cursor: "pointer",
            }}
            onClick={() => setIsWhatsappOpen(false)}
          >
            Cancelar
          </button>
        </div>
      </Modal>*/}