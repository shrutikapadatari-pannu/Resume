function notify(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function switchView(target) {
  const bioPanel = document.getElementById("view-biodata");
  const resPanel = document.getElementById("view-resume");
  const bioTab = document.getElementById("tab-biodata");
  const resTab = document.getElementById("tab-resume");

  if (target === "resume") {
    bioPanel.classList.remove("active");
    resPanel.classList.add("active");
    bioTab.classList.remove("active");
    resTab.classList.add("active");
  } else {
    resPanel.classList.remove("active");
    bioPanel.classList.add("active");
    resTab.classList.remove("active");
    bioTab.classList.add("active");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function downloadPDF() {
  const element = document.getElementById("resume-document");
  const btn = document.getElementById("pdf-btn");
  const text = document.getElementById("pdf-btn-text");

  if (typeof html2pdf === "undefined") {
    window.print();
    return;
  }

  btn.disabled = true;
  text.textContent = "Generating PDF...";

  const opt = {
    margin: [8, 8, 8, 8],
    filename: "Shrutika_Padatari_Resume.pdf",
    image: { type: "jpeg", quality: 0.98 },
    html2canvas: {
      scale: 2,
      useCORS: true,
      letterRendering: true,
      scrollX: 0,
      scrollY: 0
    },
    jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    pagebreak: { mode: ["avoid-all", "css", "legacy"] }
  };

  html2pdf()
    .set(opt)
    .from(element)
    .save()
    .then(() => {
      btn.disabled = false;
      text.textContent = "Download Resume";
      notify("Full resume downloaded as PDF");
    })
    .catch(() => {
      btn.disabled = false;
      text.textContent = "Download Resume";
      window.print();
    });
}