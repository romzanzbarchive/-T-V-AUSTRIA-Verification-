function escapeHtml(str) {
  return String(str ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}

// Search Page
const searchForm = document.getElementById("searchForm");
if (searchForm) {
  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("cardIdInput").value.trim();
    const err = document.getElementById("errorMsg");
    if (!/^[A-Za-z0-9_-]+$/.test(id)) {
      err.textContent = "Please enter a valid Card ID.";
      return;
    }
    window.location.href = `card.html?id=${encodeURIComponent(id)}`;
  });
}

// Card Page
const cardRoot = document.getElementById("cardRoot");
if (cardRoot) {
  const params = new URLSearchParams(window.location.search);
  const cardId = params.get("id");

  if (!cardId) {
    cardRoot.innerHTML = `<p style="text-align:center;padding:40px;">No Card ID provided.</p>`;
  } else {
    fetch(`card/${encodeURIComponent(cardId)}.json`)
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((card) => renderCard(card))
      .catch(() => {
        cardRoot.innerHTML = `<p style="text-align:center;padding:40px;color:#c00;">Card not found.</p>`;
      });
  }
}

function renderCard(card) {
  // TÜV AUSTRIA Design
  if (card.assessor || card.certification) {
    cardRoot.innerHTML = `
      <div class="verified-stamp">Verified</div>

      <div class="cert-card-inner">
        <div class="card-top animate-item">
          <div class="org-info">
            <div class="arabic">فرع شركة تي يو اوستريا شانغهاي المحدودة</div>
            <div class="eng">BRANCH OF TUV AUSTRIA SHANGHAI CO. LTD</div>
          </div>
          <div class="tuv-logo">
            <div class="tuv-logo-main">T<span>Ü</span>V</div>
            <div class="tuv-logo-sub">AUSTRIA</div>
          </div>
        </div>

        <div class="card-no-banner animate-item">
          <span class="card-no-label">Card No.</span>
          <span class="card-no-value">${escapeHtml(card.cardId)}</span>
        </div>

        <div class="info-grid">
          <div class="info-item animate-item">
            <span class="info-label">Name</span>
            <span class="info-value">${escapeHtml(card.name)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Iqama / ID No.</span>
            <span class="info-value">${escapeHtml(card.idNo)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Company</span>
            <span class="info-value">${escapeHtml(card.company)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Issue Date</span>
            <span class="info-value">${escapeHtml(card.issueDate)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Expiry Date</span>
            <span class="info-value">${escapeHtml(card.expiryDate)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Model</span>
            <span class="info-value">${escapeHtml(card.model)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Ref / Job No.</span>
            <span class="info-value">${escapeHtml(card.refNo)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">Issuance No.</span>
            <span class="info-value">${escapeHtml(card.issuanceNo)}</span>
          </div>
          <div class="info-item animate-item">
            <span class="info-label">CR Number</span>
            <span class="info-value">${escapeHtml(card.crNumber)}</span>
          </div>
        </div>

        <div class="qualification-box animate-item">
          <div class="q-label">Certified As</div>
          <div class="q-value">${escapeHtml(card.certification)}</div>
          <div class="q-sub">Has successfully completed the assessment and training program.</div>
        </div>

        <div class="verification-footer animate-item">
          <p><strong>The person is Certified for the job mentioned above.</strong></p>
          <p style="margin-top:6px;">To verify this card, visit:</p>
          <p><span class="red-link">${escapeHtml(card.verificationLink)}</span></p>
          <p style="margin-top:4px;">Or email: <span class="red-link">${escapeHtml(card.email)}</span></p>
          <span class="contact-line">${escapeHtml(card.phone)}</span>
        </div>

        <div class="assessor-box animate-item">
          <div>
            <div class="assessor-title">Authorised Assessor C</div>
            <div class="assessor-name">${escapeHtml(card.assessor)}</div>
          </div>
        </div>
      </div>

      <div class="bottom-stripe"></div>
    `;
    return;
  }

  // Fallback
  cardRoot.innerHTML = `
    <div style="padding:24px;color:#111;">
      <h2>${escapeHtml(card.name || "Card Details")}</h2>
      <p style="margin-top:10px;">Card No: ${escapeHtml(card.cardId)}</p>
    </div>
  `;
}
