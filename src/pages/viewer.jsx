import { useEffect, useRef, useState } from "react";
import { initScene, loadModel, applyTexture } from "./viewerLogic";
import ModelButtonGroup from "../components/ModelButtonGroup";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQuestionCircle, faRedo} from "@fortawesome/free-solid-svg-icons";
import { faWhatsapp } from "@fortawesome/free-brands-svg-icons";

import  Toast from "../components/Toast"
import  Modal from "../components/Modal"

import { Link, useLocation } from 'react-router-dom';

import '../styles/visor.css';

//Aquí se guarda todo lo necesario para controlar la escena 3D: cámara, modelo, controles, etc.
export default function Viewer() {
  //Referencia al canvas 3D Donde se Renderiza todo
  const canvasRef = useRef();
  const [sceneState, setSceneState] = useState({
    scene: null,
    camera: null,
    renderer: null,
    controls: null,
    model: null,
    isLoading: false,
    currentModelPath:null,
      });

  //Estado de navegación y modales
  const [toastMessage, setToastMessage] = useState("");
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  //Inicialización de la escena 3D
  useEffect(() => {
    const cleanup = initScene(canvasRef, setSceneState);
    return cleanup;
    
  }, []);

  // Carga del modelo cuando la escena está lista
  useEffect(() => {
    if (sceneState.scene) {
      loadModel("/models/LlaveroFull2.glb", sceneState, setSceneState, setToastMessage);
      setSceneState((prev) => ({
        ...prev,
        currentModelPath: "/models/LlaveroFull2.glb",
        currentModelName: "Llavero Cojin", // nombre legible del modelo
      }));
    }
  }, [sceneState.scene]);

  //Temporizador para ocultar el toast (Mensaje Emergente)
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 2000);
      return () => clearTimeout(timer);
    }
}, [toastMessage])

  //Renderiza el Visor en el Canvas 3D
  return (
    <div style={{ position: "relative" }}>
      
      {/* Grupo de botones para cambiar el modelo */}
      <div className="model-button-group ">
        <ModelButtonGroup
          sceneState={sceneState}
          setSceneState={setSceneState}
          loadModel={loadModel}        
          setToastMessage={setToastMessage}
        />
      </div>

      {/* Botones flotantes para ayuda, reinicio y WhatsApp */}
      <div className="float-button-group">
        {/* Botón para Obtener Ayuda*/}
        <button 
          className="float-button" 
          title="Ayuda" 
          onClick={() => setIsHelpOpen(true)}
          >
          <FontAwesomeIcon icon={faQuestionCircle} />
        </button>

        {/* Botón para reiniciar el modelo actual */}
        <button className="float-button" title="Reiniciar"
           onClick={() => {
            if (sceneState.currentModelPath) {
              loadModel(sceneState.currentModelPath, sceneState, setSceneState, setToastMessage);
            } else {
              setToastMessage({ message: "No hay modelo para reiniciar", type: "warning" });
            }
          }}
          >
          <FontAwesomeIcon icon={faRedo} />
        </button>

          {/* Botón para abrir WhatsApp con mensaje prellenado 
            y muestra el modal de envio por WhatsApp*/}
        <button
          className="float-button"
          title="Enviar por WhatsApp"
          onClick={() => {
            const modelo = sceneState.currentModelName;
            if (!modelo) {
              setToastMessage({ message: "No hay modelo seleccionado", type: "warning" });
              return;
            }

            const mensaje = encodeURIComponent(
              `Hola buen dia, me gustaria una cotización del modelo "${modelo}", Adjunto la imagen original`
            );
            const link = `https://api.whatsapp.com/send?phone=522381111160&text=${mensaje}`;
            window.open(link, "_blank");
          }}
        >
          <FontAwesomeIcon icon={faWhatsapp} />
        </button>
      </div>

      
      
      {/* Modal de ayuda con instrucciones para usar el visor */}
      <Modal isOpen={isHelpOpen} onClose={() => setIsHelpOpen(false)}>
        <h2>¿Cómo usar el visor?</h2><br></br>
        <ul>
          <li>🖱️ Usa el mouse para rotar, acercar o mover el modelo.</li><br></br>
          <li>🖼️ Al elegir una imagen, se aplicará automáticamente al modelo.</li><br></br>
          <li>⚫ Algunos modelos tienen variantes: haz clic en el botón negro en la esquina superior derecha.</li><br></br>
          <li>🔄 El botón “Reiniciar” restablece el modelo a su estado original.</li><br></br>
          <li>📩  Al enviar mensaje por Whatsapp adjunta manualmente la <b>imagen que usaste en el visor</b> y, de forma opcional,
          una <b>captura de pantalla del modelo</b> antes de enviar el mensaje por WhatsApp </li>
        </ul>
      </Modal>


      <input
        type="file"
        accept="image/*, .jpg, .png, .jpeg"
        className="image-upload-container"
        style={{ bottom: "20px", left: "20px", zIndex: 10 }}
        onChange={(e) => applyTexture(e, sceneState, setToastMessage)}
      />

      {/* Componente Toast para mostrar mensajes temporales */}
      {toastMessage && (
      <Toast
        message={toastMessage.message}
        type={toastMessage.type}
        onClose={() => setToastMessage(null)}
      />
    )}
    {/* Canvas donde se renderiza la escena 3D */}
      <canvas ref={canvasRef} id="viewer" style={{ width: "100%", height: "100vh", display: "block" }} />
    </div>
  );
}

