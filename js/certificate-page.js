(function () {
  const container = document.getElementById("certificate-content");

  if (!isFinalTestPassed()) {
    container.innerHTML = `<div class="locked-message">Your certificate unlocks once you pass the Final Test.<br><br><a class="btn secondary" href="final-test.html">Go to Final Test</a></div>`;
    return;
  }

  const CANVAS_W = 1400;
  const CANVAS_H = 990;

  const identity = getIdentity();
  if (identity) {
    renderCertificate(identity);
  } else {
    renderRegistration();
  }

  function renderRegistration() {
    container.innerHTML = `
      <div class="notice">
        Enter your email and the name you'd like printed on your certificate. This is a one-time step —
        once submitted, this browser is permanently linked to that name so a new certificate can't be
        minted under a different name later.
      </div>
      <div class="name-form">
        <label for="reg-email">Email:</label>
        <input type="email" id="reg-email" placeholder="you@example.com" />
      </div>
      <div class="name-form">
        <label for="reg-name">Full name for certificate:</label>
        <input type="text" id="reg-name" placeholder="Your full name" />
      </div>
      <button id="create-cert-btn" class="btn">Create My Certificate</button>
    `;

    document.getElementById("create-cert-btn").addEventListener("click", () => {
      const email = document.getElementById("reg-email").value.trim();
      const name = document.getElementById("reg-name").value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return;
      }
      if (!name) {
        alert("Please enter your name.");
        return;
      }

      setIdentity({ email, name, date: new Date().toISOString() });
      renderCertificate(getIdentity());
    });
  }

  function renderCertificate(identity) {
    container.innerHTML = `
      <div class="quiz-result pass">Certificate registered to ${escapeHtml(identity.name)} (${escapeHtml(identity.email)})</div>
      <div class="certificate-preview">
        <canvas id="cert-canvas" width="${CANVAS_W}" height="${CANVAS_H}"></canvas>
      </div>
      <button id="download-pdf-btn" class="btn">Download as PDF</button>
      <p class="text-link-reset">This certificate is permanently linked to the name and email registered on this device/browser. It's a lightweight safeguard against generating multiple certificates under different names, not a full account system — it does not carry over to another browser or device.</p>
    `;

    const canvas = document.getElementById("cert-canvas");
    const ctx = canvas.getContext("2d");
    drawCertificate(ctx, identity.name);

    document.getElementById("download-pdf-btn").addEventListener("click", () => {
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: "landscape", unit: "px", format: [CANVAS_W, CANVAS_H] });
      const imgData = canvas.toDataURL("image/png");
      pdf.addImage(imgData, "PNG", 0, 0, CANVAS_W, CANVAS_H);
      const nameForFile = identity.name.replace(/[^a-z0-9]+/gi, "_");
      pdf.save(`HOPe_Reconstruction_Learning_Certificate_${nameForFile}.pdf`);
    });
  }

  function escapeHtml(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
  }

  function drawCertificate(ctx, name) {
    const displayName = name.trim();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Outer border
    ctx.strokeStyle = "#0f3a5f";
    ctx.lineWidth = 10;
    ctx.strokeRect(30, 30, CANVAS_W - 60, CANVAS_H - 60);

    // Inner gold border
    ctx.strokeStyle = "#c8973a";
    ctx.lineWidth = 3;
    ctx.strokeRect(55, 55, CANVAS_W - 110, CANVAS_H - 110);

    ctx.textAlign = "center";

    ctx.fillStyle = "#5c6b77";
    ctx.font = "26px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("HOPe RECONSTRUCTION LEARNING PROGRAM — INTERACTIVE COMPANION", CANVAS_W / 2, 160);

    ctx.fillStyle = "#0f3a5f";
    ctx.font = "bold 64px Georgia, 'Times New Roman', serif";
    ctx.fillText("Certificate of Completion", CANVAS_W / 2, 250);

    ctx.strokeStyle = "#c8973a";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(CANVAS_W / 2 - 140, 285);
    ctx.lineTo(CANVAS_W / 2 + 140, 285);
    ctx.stroke();

    ctx.fillStyle = "#22303c";
    ctx.font = "28px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillText("This certifies that", CANVAS_W / 2, 370);

    ctx.fillStyle = "#0f3a5f";
    ctx.font = "italic bold 56px Georgia, 'Times New Roman', serif";
    ctx.fillText(displayName, CANVAS_W / 2, 450);

    ctx.strokeStyle = "#dde3e8";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(CANVAS_W / 2 - 260, 472);
    ctx.lineTo(CANVAS_W / 2 + 260, 472);
    ctx.stroke();

    ctx.fillStyle = "#22303c";
    ctx.font = "24px 'Helvetica Neue', Arial, sans-serif";
    wrapText(
      ctx,
      "has successfully completed all five courses and the final assessment of the Reconstruction Learning Program interactive companion, based on the video series published by the Hiroshima Organization for Global Peace (HOPe).",
      CANVAS_W / 2, 530, 900, 34
    );

    const dateStr = new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
    ctx.font = "22px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#5c6b77";
    ctx.fillText(`Date: ${dateStr}`, CANVAS_W / 2, 700);

    ctx.font = "16px 'Helvetica Neue', Arial, sans-serif";
    ctx.fillStyle = "#8fa4b3";
    wrapText(
      ctx,
      "This is a certificate of completion for an independent study companion and is not an official credential issued by Hiroshima Prefecture or HOPe.",
      CANVAS_W / 2, 900, 1000, 22
    );
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = text.split(" ");
    let line = "";
    let lines = [];
    words.forEach((word) => {
      const testLine = line + word + " ";
      if (ctx.measureText(testLine).width > maxWidth && line !== "") {
        lines.push(line);
        line = word + " ";
      } else {
        line = testLine;
      }
    });
    lines.push(line);
    lines.forEach((l, i) => ctx.fillText(l.trim(), x, y + i * lineHeight));
  }
})();
