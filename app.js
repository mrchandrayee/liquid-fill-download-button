(() => {
  const cards = [...document.querySelectorAll(".demo-card")];
  const toastEl = document.querySelector("#toast");
  const toast = message => {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(window.__toastTimer);
    window.__toastTimer = setTimeout(() => toastEl.classList.remove("show"), 1900);
  };

  // A tiny local file stream lets the animation use measured bytes rather than a timer.
  function makeDemoResponse() {
    const size = 192 * 1024;
    let sent = 0;
    const chunkSize = 8 * 1024;
    const body = new ReadableStream({
      async pull(controller) {
        if (sent >= size) {
          controller.close();
          return;
        }
        await new Promise(resolve => setTimeout(resolve, 55));
        const length = Math.min(chunkSize, size - sent);
        const chunk = new Uint8Array(length);
        for (let i = 0; i < length; i++) chunk[i] = (sent + i * 13) % 251;
        sent += length;
        controller.enqueue(chunk);
      }
    });
    return new Response(body, {
      headers: {
        "Content-Type": "application/octet-stream",
        "Content-Length": String(size),
        "Content-Disposition": 'attachment; filename="vanta-demo-file.bin"'
      }
    });
  }

  function setCardState(card, state, progress = 0) {
    card.querySelectorAll(".brim, [data-download]").forEach(el => {
      el.dataset.state = state;
      el.style.setProperty("--p", String(progress));
      if (el.classList.contains("brim")) el.style.setProperty("--u", "1");
    });
  }

  async function runDownload(card) {
    if (card.dataset.busy === "true") return;
    if (card.dataset.state === "done") {
      const blob = card._downloadBlob || new Blob(["Demo download file from the liquid button animation."], {type:"text/plain"});
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "liquid-button-demo.txt";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Demo file downloaded");
      return;
    }

    card.dataset.busy = "true";
    card.dataset.state = "work";
    setCardState(card, "work", 0);

    try {
      const response = makeDemoResponse();
      const total = Number(response.headers.get("content-length")) || 0;
      const reader = response.body.getReader();
      const chunks = [];
      let received = 0;

      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        chunks.push(value);
        received += value.length;
        const progress = total ? Math.min(1, received / total) : 0;
        setCardState(card, "work", progress);
      }

      card._downloadBlob = new Blob(chunks, {type:"application/octet-stream"});
      setCardState(card, "done", 1);
      card.dataset.state = "done";
      toast("Download complete — click Open file");
    } catch (error) {
      setCardState(card, "idle", 0);
      card.dataset.state = "idle";
      toast("Download failed. Try again.");
    } finally {
      card.dataset.busy = "false";
    }
  }

  cards.forEach(card => {
    card.dataset.state = "idle";
    card.querySelectorAll("[data-download]").forEach(button => {
      button.dataset.state = "idle";
      button.addEventListener("click", () => runDownload(card));
    });
    card.querySelectorAll(".brim").forEach(brim => brim.dataset.state = "idle");
  });

  document.querySelector("#resetAll").addEventListener("click", () => {
    cards.forEach(card => {
      if (card.dataset.busy === "true") return;
      card.dataset.state = "idle";
      card._downloadBlob = null;
      setCardState(card, "idle", 0);
    });
    toast("Animations reset");
  });
})();