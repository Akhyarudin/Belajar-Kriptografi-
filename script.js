function showPanel(id) {
  document.querySelectorAll('.panel')
    .forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
}

/* ====== KEY GENERATOR ====== */
function generateKey(prefix) {
  return prefix + "-" + Math.random().toString(36).substring(2, 10).toUpperCase();
}

/* ====== SIMETRIS ====== */
function encryptSym() {
  symCipher.value = btoa(symPlain.value + "|KEY|" + symKeySender.value);
}

function decryptSym() {
  try {
    const d = atob(symCipher.value);
    symResult.value = d.endsWith("|KEY|" + symKeyReceiver.value)
      ? d.replace("|KEY|" + symKeyReceiver.value, "")
      : "❌ Kunci salah";
  } catch {
    symResult.value = "Gagal dekripsi";
  }
}

/* ====== ASIMETRIS (EPHEMERAL) ====== */
function encryptAsym() {
  const pub = generateKey("PUB");
  const priv = generateKey("PRIV");

  publicKey.value = pub;
  privateKey.value = priv;

  asymCipher.value = btoa(asymPlain.value + "|PUB|" + pub);
}

function decryptAsym() {
  try {
    asymResult.value = atob(asymCipher.value).split("|PUB|")[0];
  } catch {
    asymResult.value = "Gagal dekripsi";
  }
}

/* ====== END TO END (FORWARD SECRECY) ====== */
let eCipher = "";

function sendE2EE() {
  const sessionKey = generateKey("SESSION");

  eKeySender.value = sessionKey;
  eKeyReceiver.value = sessionKey;

  eCipher = btoa(ePlain.value + "|KEY|" + sessionKey);
  eCipherSender.value = eCipher;
  eServer.value = eCipher;
}

function receiveE2EE() {
  try {
    const d = atob(eCipher);
    eResult.value = d.endsWith("|KEY|" + eKeyReceiver.value)
      ? d.replace("|KEY|" + eKeyReceiver.value, "")
      : "❌ Session key salah";
  } catch {
    eResult.value = "Gagal dekripsi";
  }
}
