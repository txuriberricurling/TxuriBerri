// ============================================================
//  CONFIGURACIÓN — App C.H. Txuri-Berri
//  Es el único archivo que hay que rellenar antes de subir a GitHub.
// ============================================================
export const CONFIG = {
  // 1) Bloque firebaseConfig de Firebase (Configuración del proyecto › Tus apps › App web).
  //    Mientras apiKey ponga "PEGAR_AQUI" la app funciona en MODO PRUEBA (nada se guarda).
  firebase: {
    apiKey: "PEGAR_AQUI",
    authDomain: "",
    projectId: "",
    storageBucket: "",
    messagingSenderId: "",
    appId: ""
  },
  // 2) URL de la implementación del Apps Script (termina en /exec).
  scriptUrl: "",
  // 3) Cuenta del club: administrador principal (debe coincidir con firestore.rules y Code.gs).
  adminPrincipal: "txuriberri.curling@gmail.com"
};
