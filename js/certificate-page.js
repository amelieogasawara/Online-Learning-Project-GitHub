/*
 * Certificate page: renders a certificate to a canvas once the final test is
 * passed, and offers a PDF (via jsPDF) or PNG download.
 */

const certificateContent = document.querySelector("#certificate-content");

const CERT_WIDTH = 1414;   // ~A4 landscape at 120dpi
const CERT_HEIGHT = 1000;

const CERT_COLORS = {
  cyan: "#26c2e8",
  cyanDark: "#159fc4",
  yellow: "#f7ca1d",
  text: "#4c4948",
  subtext: "#a3a8ac",
  ink: "#35403f"
};

function formatCertificateDate(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  if (isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

/* Draws `text` centred at `y`, wrapping to `maxWidth`. Returns the next y. */
function drawWrappedCentered(ctx, text, y, maxWidth, lineHeight) {
  const words = String(text).split(" ");
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const candidate = line ? line + " " + word : word;
    if (ctx.measureText(candidate).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });
  if (line) lines.push(line);

  lines.forEach((entry, i) => {
    ctx.fillText(entry, CERT_WIDTH / 2, y + i * lineHeight);
  });
  return y + lines.length * lineHeight;
}

function drawCertificate(canvas, name, dateString) {
  const ctx = canvas.getContext("2d");
  canvas.width = CERT_WIDTH;
  canvas.height = CERT_HEIGHT;

  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, CERT_WIDTH, CERT_HEIGHT);

  // Outer cyan frame with a thin yellow inner rule.
  ctx.strokeStyle = CERT_COLORS.cyan;
  ctx.lineWidth = 14;
  ctx.strokeRect(34, 34, CERT_WIDTH - 68, CERT_HEIGHT - 68);
  ctx.strokeStyle = CERT_COLORS.yellow;
  ctx.lineWidth = 3;
  ctx.strokeRect(60, 60, CERT_WIDTH - 120, CERT_HEIGHT - 120);

  // Cyan band across the top, echoing the site header.
  ctx.fillStyle = CERT_COLORS.cyan;
  ctx.fillRect(60, 60, CERT_WIDTH - 120, 118);

  ctx.textAlign = "center";
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText("Reconstruction Learning Program", CERT_WIDTH / 2, 122);
  ctx.font = "20px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText(
    "Interactive Companion  ·  Hiroshima Organization for Global Peace (HOPe)",
    CERT_WIDTH / 2, 156
  );

  ctx.fillStyle = CERT_COLORS.ink;
  ctx.font = "bold 66px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText("Certificate of Completion", CERT_WIDTH / 2, 300);

  ctx.fillStyle = CERT_COLORS.subtext;
  ctx.font = "23px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText("This certifies that", CERT_WIDTH / 2, 380);

  // Learner name on a ruled line.
  ctx.fillStyle = CERT_COLORS.ink;
  ctx.font = "italic 62px Georgia, 'Times New Roman', serif";
  ctx.fillText(name, CERT_WIDTH / 2, 480);

  ctx.strokeStyle = CERT_COLORS.cyan;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(CERT_WIDTH / 2 - 380, 512);
  ctx.lineTo(CERT_WIDTH / 2 + 380, 512);
  ctx.stroke();

  ctx.fillStyle = CERT_COLORS.text;
  ctx.font = "25px 'Noto Sans', Helvetica, Arial, sans-serif";
  const bodyEnd = drawWrappedCentered(
    ctx,
    "has completed all five courses of “Think about Peace — Hiroshima as a " +
    "Starting Point,” passing every lecture quiz and the final test.",
    570, CERT_WIDTH - 320, 40
  );

  ctx.fillStyle = CERT_COLORS.cyanDark;
  ctx.font = "bold 22px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText(
    COURSES.length + " courses  ·  " + getTotalCounts().total +
    " lectures  ·  final test passed",
    CERT_WIDTH / 2, bodyEnd + 46
  );

  ctx.fillStyle = CERT_COLORS.subtext;
  ctx.font = "21px 'Noto Sans', Helvetica, Arial, sans-serif";
  ctx.fillText("Completed on " + dateString, CERT_WIDTH / 2, bodyEnd + 100);

  ctx.fillStyle = CERT_COLORS.subtext;
  ctx.font = "16px 'Noto Sans', Helvetica, Arial, sans-serif";
  drawWrappedCentered(
    ctx,
    "Issued by this independent study companion. Original videos and course " +
    "content © Hiroshima Prefecture / HOPe. This is not an official HOPe credential.",
    CERT_HEIGHT - 128, CERT_WIDTH - 340, 26
  );
}

function slugifyName(name) {
  return String(name).trim().toLowerCase().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "") || "certificate";
}

function downloadPdf(canvas, name) {
  const jsPdfNamespace = window.jspdf;
  if (!jsPdfNamespace || !jsPdfNamespace.jsPDF) return false;
  const doc = new jsPdfNamespace.jsPDF({
    orientation: "landscape",
    unit: "pt",
    format: "a4"
  });
  // A4 landscape in points.
  doc.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 841.89, 595.28);
  doc.save("hope-companion-certificate-" + slugifyName(name) + ".pdf");
  return true;
}

function downloadPng(canvas, name) {
  const link = document.createElement("a");
  link.href = canvas.toDataURL("image/png");
  link.download = "hope-companion-certificate-" + slugifyName(name) + ".png";
  link.click();
}

function renderCertificatePage() {
  const progress = loadProgress();

  if (!isCertificateUnlocked(progress)) {
    const locked = document.createElement("div");
    locked.className = "locked-message";

    const message = document.createElement("p");
    if (!isFinalTestUnlocked(progress)) {
      const counts = getTotalCounts(progress);
      message.textContent = "Your certificate unlocks after you pass the final test, " +
        "which itself unlocks once all five courses are done (" + counts.done + " of " +
        counts.total + " lectures complete).";
    } else {
      message.textContent = "All five courses are done — pass the final test and your " +
        "certificate will appear here.";
    }
    locked.appendChild(message);

    if (isFinalTestUnlocked(progress)) {
      const link = document.createElement("a");
      link.className = "btn secondary";
      link.href = "final-test.html";
      link.textContent = "Go to the Final Test →";
      locked.appendChild(link);
    } else {
      locked.appendChild(makeHomeLink("Home", "secondary"));
    }

    certificateContent.appendChild(locked);
    return;
  }

  const dateString = formatCertificateDate(
    progress.finalTest ? progress.finalTest.passedAt : null
  );

  const intro = document.createElement("p");
  intro.className = "meta";
  intro.textContent = "Enter the name you'd like on your certificate, then download it " +
    "as a PDF or an image.";
  certificateContent.appendChild(intro);

  /* --- name form --- */
  const form = document.createElement("form");
  form.className = "name-form";

  const label = document.createElement("label");
  label.setAttribute("for", "learner-name");
  label.textContent = "Your name";
  label.style.fontSize = "0.9rem";
  form.appendChild(label);

  const input = document.createElement("input");
  input.type = "text";
  input.id = "learner-name";
  input.placeholder = "e.g. Amelie Ogasawara";
  input.maxLength = 60;
  input.value = getLearnerName(progress);
  form.appendChild(input);

  const save = document.createElement("button");
  save.className = "btn";
  save.type = "submit";
  save.textContent = "Update certificate";
  form.appendChild(save);

  certificateContent.appendChild(form);

  const error = document.createElement("p");
  error.className = "field-error";
  error.hidden = true;
  certificateContent.appendChild(error);

  /* --- canvas preview --- */
  const preview = document.createElement("div");
  preview.className = "certificate-preview";
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  preview.appendChild(canvas);
  certificateContent.appendChild(preview);

  /* --- downloads --- */
  const row = document.createElement("div");
  row.className = "btn-row";

  const pdfButton = document.createElement("button");
  pdfButton.className = "btn";
  pdfButton.type = "button";
  pdfButton.textContent = "Download PDF";
  row.appendChild(pdfButton);

  const pngButton = document.createElement("button");
  pngButton.className = "btn secondary";
  pngButton.type = "button";
  pngButton.textContent = "Download PNG";
  row.appendChild(pngButton);

  row.appendChild(makeHomeLink("Home", "ghost"));

  certificateContent.appendChild(row);

  const pdfNote = document.createElement("p");
  pdfNote.className = "field-error";
  pdfNote.hidden = true;
  certificateContent.appendChild(pdfNote);

  function currentName() {
    return input.value.trim();
  }

  function paint() {
    const name = currentName() || "Your name here";
    canvas.setAttribute("aria-label", "Certificate of completion for " + name);
    drawCertificate(canvas, name, dateString);
  }

  function requireName() {
    if (currentName()) {
      error.hidden = true;
      return true;
    }
    error.hidden = false;
    error.textContent = "Please enter a name before downloading.";
    input.focus();
    return false;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    setLearnerName(currentName());
    error.hidden = true;
    paint();
  });

  input.addEventListener("input", paint);

  pdfButton.addEventListener("click", () => {
    if (!requireName()) return;
    setLearnerName(currentName());
    paint();
    if (!downloadPdf(canvas, currentName())) {
      pdfNote.hidden = false;
      pdfNote.textContent = "The PDF library couldn't be loaded (it comes from a CDN, " +
        "so this needs an internet connection). Use Download PNG instead.";
    } else {
      pdfNote.hidden = true;
    }
  });

  pngButton.addEventListener("click", () => {
    if (!requireName()) return;
    setLearnerName(currentName());
    paint();
    downloadPng(canvas, currentName());
  });

  paint();
}

renderCertificatePage();
