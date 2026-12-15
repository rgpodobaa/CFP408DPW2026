const contactForm = document.querySelector("#contact-form");

if (contactForm instanceof HTMLFormElement) {
  const contactEmail = document.querySelector("#contact-email");
  const contactCourse = document.querySelector("#contact-course");
  const contactMessage = document.querySelector("#contact-message");
  const contactMailto = document.querySelector("#contact-mailto");
  const contactStatus = document.querySelector("#contact-status");
  const contactFallback = document.querySelector("#contact-fallback");

  if (
    contactEmail instanceof HTMLInputElement
    && contactCourse instanceof HTMLSelectElement
    && contactMessage instanceof HTMLTextAreaElement
    && contactStatus instanceof HTMLElement
    && contactFallback instanceof HTMLAnchorElement
  ) {
    const recipient = "cfp408lomas@gmail.com";

    const buildDraft = () => {
      const courseLabel = contactCourse.value || "cursos del CFP N° 408";
      const subject = `Consulta sobre ${courseLabel} - CFP N° 408`;
      const lines = [];

      if (contactEmail.value.trim()) {
        lines.push(`Correo de contacto: ${contactEmail.value.trim()}`);
      }
      if (contactCourse.value) {
        lines.push(`Curso: ${contactCourse.value}`);
      }
      if (lines.length > 0) {
        lines.push("");
      }
      lines.push(contactMessage.value.trim());

      const body = lines.join("\n");

      const gmailUrl = new URL("https://mail.google.com/mail/");
      gmailUrl.search = new URLSearchParams({
        view: "cm",
        fs: "1",
        to: recipient,
        su: subject,
        body,
      }).toString();

      const mailtoParams = new URLSearchParams({ subject, body })
        .toString()
        .replace(/\+/g, "%20");
      const mailtoUrl = `mailto:${recipient}?${mailtoParams}`;

      return { gmailUrl: gmailUrl.toString(), mailtoUrl };
    };

    const syncMailtoHref = () => {
      if (contactMailto instanceof HTMLAnchorElement) {
        contactMailto.href = buildDraft().mailtoUrl;
      }
    };

    contactForm.addEventListener("input", syncMailtoHref);
    contactForm.addEventListener("change", syncMailtoHref);
    syncMailtoHref();

    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const { gmailUrl, mailtoUrl } = buildDraft();
      contactFallback.href = gmailUrl;
      if (contactMailto instanceof HTMLAnchorElement) {
        contactMailto.href = mailtoUrl;
      }

      const composeWindow = window.open(gmailUrl, "_blank");

      if (composeWindow) {
        composeWindow.opener = null;
        contactStatus.textContent =
          "Se abrió un borrador en Gmail Web. Si preferís usar otro correo, hacé clic en «Usar app de correo».";
        contactFallback.hidden = true;
      } else {
        contactStatus.textContent =
          "El navegador bloqueó la ventana emergente. Podés abrir Gmail Web con el enlace de abajo o usar «Usar app de correo».";
        contactFallback.hidden = false;
      }
    });
  }
}
