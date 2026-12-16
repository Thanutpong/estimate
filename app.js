(() => {
  const CATEGORIES = [
    { id: "HV_01.1", label: "แรงสูง 01.1", group: "แรงสูง" },
    { id: "HV_02.1", label: "แรงสูง 02.1", group: "แรงสูง" },
    { id: "HV_02.2", label: "แรงสูง 02.2", group: "แรงสูง" },
    { id: "HV_03.1", label: "แรงสูง 03.1", group: "แรงสูง" },
    { id: "TR_01.1", label: "หม้อแปลง 01.1", group: "หม้อแปลง" },
    { id: "TR_02.1", label: "หม้อแปลง 02.1", group: "หม้อแปลง" },
    { id: "TR_02.2", label: "หม้อแปลง 02.2", group: "หม้อแปลง" },
    { id: "LV_01.1", label: "แรงต่ำ 01.1", group: "แรงต่ำ" },
    { id: "LV_02.1", label: "แรงต่ำ 02.1", group: "แรงต่ำ" },
    { id: "LV_02.2", label: "แรงต่ำ 02.2", group: "แรงต่ำ" },
    { id: "SL_02.2", label: "ไฟสาธารณะ 02.2", group: "ไฟสาธารณะ" },
  ];

  const CURRENT_CONFIGS = [
    ["", "-- เลือกรูปแบบเดิม --"],
    ["SP", "SP (CrossArm-Single)"],
    ["DP", "DP (CrossArm-Double)"],
    ["SP.AL", "SP.AL (AlleyArm-Single)"],
    ["DP.AL", "DP.AL (AlleyArm-Double)"],
    ["CSC", "CSC (Cable Spacer X-Arm)"],
    ["CTB", "CTB (Steel Tangent Bracket)"],
    ["CCB", "CCB (Steel Corner Bracket)"],
    ["DE", "DE (DeadEnd)"],
    ["DDE", "DDE (Double DeadEnd)"],
    ["DDE.AL", "DDE.AL (Double DeadEnd Alley)"],
    ["BA", "BA (BuckArm)"],
    ["BA.AL", "BA.AL (BuckArm-Alley)"],
    ["H-Frame", "H-Frame"],
    ["ไม่มีหัวเสา/เสาแรงต่ำ", "ไม่มีหัวเสา / เสาแรงต่ำเดิม"],
  ];

  const CONDUCTOR_TYPES = [
    ["", "-- เลือกชนิดสาย --"],
    ["ACSR (สายอลูมิเนียมแกนเหล็ก)", "ACSR (สายอลูมิเนียมแกนเหล็ก)"],
    ["SAC (Space Aerial Cable 22 kV)", "SAC (Space Aerial Cable 22 kV)"],
    ["PIC (Partially Insulated Cable)", "PIC (หุ้มฉนวนบางส่วน)"],
    ["ABCN (สายอะลูมิเนียมหุ้มฉนวน)", "ABCN (สายอะลูมิเนียมหุ้มฉนวน)"],
    ["THW / CV / สายเปลือย", "THW / CV / สายเปลือยอื่นๆ"],
  ];

  const WIRE_SIZES = [
    ["", "-- เลือกขนาดสาย --"],
    ["35 sq.mm.", "35 sq.mm."],
    ["50 sq.mm.", "50 sq.mm."],
    ["70 sq.mm.", "70 sq.mm."],
    ["95 sq.mm.", "95 sq.mm."],
    ["120 sq.mm.", "120 sq.mm."],
    ["185 sq.mm.", "185 sq.mm."],
  ];

  const NEW_POLE_SIZES = [
    ["", "-- ว่าง (ไม่เลือกเสา) --"],
    ["1000010012", "เสา คอร. 12.20 เมตร (1000010012)"],
    ["1000010004", "เสา คอร. 12.00 เมตร (1000010004)"],
    ["1000010013", "เสา คอร. 14.30 เมตร (1000010013)"],
    ["1000010002", "เสา คอร. 9.00 เมตร (1000010002)"],
  ];

  const NEW_POLE_HEADS = [
    ["", "-- ไม่เลือกหัวเสา --"],
    ["BA_12", "BA บนเสา 12.20 + Line post + สาย 50 (20214) [ชุด BA]"],
    ["BA_14", "BA บนเสา 14.30 + Line post + สาย 50 (20214) [ชุด BA]"],
    ["BA_AL_12", "BA AL บนเสา 12.20 + Line post + สาย 50 (20235) [ชุด BA]"],
    ["BA_AL_14", "BA AL บนเสา 14.30 + Line post + สาย 50 (20235) [ชุด BA]"],
    ["20201", "SP — X-ARM-C, 3-P, SP 0-5 (20201) [ใช้บ่อย]"],
    ["20231", "SP.AL — A-ARM-C, 3-P, SP 0-5 (20231) [ใช้บ่อย]"],
    ["20202", "DP — X-ARM-C, 3-P, DP 5-30 (20202)"],
    ["20213", "DE — X-ARM-C, 3-P, DE FOR AERIAL CABLE 22 kV (20213) [ใช้บ่อย]"],
    ["20215", "DE.AL — A-ARM-C, 3-P, DE FOR AERIAL CABLE 22 kV (20215) [ใช้บ่อย]"],
    ["20239", "DDE — X-ARM-C, 3-P, 1 CCT, DDE FOR SAC 12.20 M. (20239) [ใช้บ่อย]"],
    ["20505", "CTB — AERIAL CABLE ON STEEL BRACKET TANGENT 0-5 12M (20505) [ใช้บ่อย]"],
    ["20520", "CCB — SAC ON STEEL BRACKET CORNER 0-30 1 CCT (20520) [ใช้บ่อย]"],
    ["20503", "CSC — SET OF EQUIPMENT FOR CABLE SPACER INS. (20503) [ใช้บ่อย]"],
    ["LED_9", "ชุดโคมไฟ LED 20 W บนเสา 9 [ชุดSETทำเอง]"],
    ["LED_12", "ชุดโคมไฟ LED 20 W บนเสา 12.20 [ชุดSETทำเอง]"],
  ];

  const SYNONYMS = [
    ["เสา", "pole"],
    ["เทโคน", "foundation concrete 1/3/5"],
    ["คอน", "crossarm x-arm a-arm"],
    ["แขนข้าง", "a-arm alley"],
    ["ลูกถ้วย", "insulator"],
    ["แขวน", "suspension"],
    ["ก้านตรง", "pin"],
    ["ไลน์โพส", "line post line-post"],
    ["แหวนโค้ง", "washer curved"],
    ["แหวนแบน", "washer plain square"],
    ["แหวนสปริง", "washer lock spring"],
    ["น็อต", "bolt"],
    ["เหล็กประกับ", "brace flat"],
    ["สายล่อฟ้า", "overhead ground wire ohgw"],
    ["ยึดโยง", "guy gy"],
    ["เคเบิลอากาศ", "aerial cable sac"],
    ["หม้อแปลง", "transformer"],
    ["ฟิวส์", "fuse cutout cut-out"],
    ["ล่อฟ้า", "lightning arrester"],
    ["ไฟสาธารณะ", "street light lamp"],
    ["มิเตอร์", "meter"],
    ["สายไฟ", "cable conductor wire"],
  ];

  const STORAGE_KEY = "pea_boq_estimator_v2";
  const JOBS_STORAGE_KEY = "pea_boq_jobs_v3";

  const raw = window.PEA_DATA || { materials: [], sets: [], frequent: [] };
  const setMap = new Map();
  const matMap = new Map();
  const freqMap = new Map();

  raw.frequent.forEach((f) => {
    if (!freqMap.has(f.code)) {
      freqMap.set(f.code, { ...f });
    } else if (f.alias && !freqMap.get(f.code).alias) {
      freqMap.get(f.code).alias = f.alias;
    }
  });

  const catalog = [];

  raw.sets.forEach((s) => {
    setMap.set(s.code, s);
    const freq = freqMap.get(s.code);
    const alias = freq?.alias || "";
    catalog.push({
      type: "set",
      code: s.code,
      name: s.name || (freq ? freq.name : ""),
      alias,
      unit: "ชุด",
      group: s.group,
      isFrequent: Boolean(freq),
      freqSheet: freq ? freq.sheet : "",
      items: s.items || [],
      searchBlob: buildSearchBlob(s.code, s.name, freq ? freq.name : "", alias),
    });
  });

  raw.materials.forEach((m) => {
    matMap.set(m.code, m);
    if (setMap.has(m.code)) return;
    const freq = freqMap.get(m.code);
    const alias = freq?.alias || "";
    catalog.push({
      type: "material",
      code: m.code,
      name: m.name,
      alias,
      unit: m.unit || "ชิ้น",
      status: m.status,
      reusable: m.reusable,
      isFrequent: Boolean(freq),
      freqSheet: freq ? freq.sheet : "",
      searchBlob: buildSearchBlob(m.code, m.name, freq ? freq.name : "", alias),
    });
  });

  function buildSearchBlob(code, name, extra, alias) {
    let text = `${code} ${alias || ""} ${name || ""} ${extra || ""}`.toLowerCase();
    // Add space-normalized version so "bolt,machine" matches "bolt, machine"
    text += " " + text.replace(/[,()]/g, " ");
    for (const [th, en] of SYNONYMS) {
      if (text.includes(th)) text += " " + en;
      if (en.split(" ").some((w) => text.includes(w))) text += " " + th;
    }
    return text;
  }

  const frequentCatalog = catalog.filter((it) => it.isFrequent);

  function isSubsequence(needle, haystack) {
    if (!needle) return true;
    let i = 0;
    for (let j = 0; j < haystack.length && i < needle.length; j++) {
      if (needle[i] === haystack[j]) i++;
    }
    return i === needle.length;
  }

  function fuzzyScore(item, tokens, rawQuery) {
    const blob = item.searchBlob;
    const codeLower = item.code.toLowerCase();
    if (codeLower === rawQuery) return 1000;
    if (codeLower.startsWith(rawQuery)) return 800;

    let score = 0;
    let matchedTokens = 0;

    for (const tok of tokens) {
      if (blob.includes(tok)) {
        matchedTokens++;
        score += codeLower.includes(tok) ? 120 : 80;
      } else if (tok.length >= 3 && isSubsequence(tok, blob)) {
        matchedTokens += 0.6;
        score += 25;
      }
    }

    if (matchedTokens === 0) return 0;
    if (matchedTokens >= tokens.length) score += 150;
    if (item.isFrequent) score += 60;
    if (item.type === "set") score += 10;
    return score;
  }

  function searchCatalog(queryStr, limit = 18) {
    const q = (queryStr || "").trim().toLowerCase();
    const tokens = q.replace(/[,()]/g, " ").split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return frequentCatalog.slice(0, limit);
    }

    // Search frequentCatalog ("ใช้บ่อย") first for instant speed
    const runSearch = (pool) => {
      const hits = [];
      for (let i = 0; i < pool.length; i++) {
        const item = pool[i];
        const blob = item.searchBlob;
        const codeLower = item.code.toLowerCase();
        const aliasLower = (item.alias || "").toLowerCase();
        if (codeLower === q) {
          hits.push({ item, score: 1000, fullMatch: true });
          continue;
        }
        if (aliasLower && aliasLower === q) {
          hits.push({ item, score: 950, fullMatch: true });
          continue;
        }
        if (codeLower.startsWith(q)) {
          hits.push({ item, score: 800, fullMatch: true });
          continue;
        }
        let matched = 0;
        let score = 0;
        if (aliasLower && aliasLower.includes(q)) {
          score += 450;
          matched = tokens.length;
        } else {
          for (let t = 0; t < tokens.length; t++) {
            const tok = tokens[t];
            if (blob.includes(tok)) {
              matched++;
              score += aliasLower.includes(tok) ? 220 : codeLower.includes(tok) ? 120 : 80;
            }
          }
        }
        if (matched > 0) {
          const fullMatch = matched === tokens.length;
          if (fullMatch) score += 150;
          if (item.isFrequent) score += 40;
          if (item.type === "set") score += 10;
          hits.push({ item, score, fullMatch });
        }
      }
      return hits;
    };

    let fastHits = runSearch(frequentCatalog);
    const hasFullMatchInFreq = fastHits.some((h) => h.fullMatch);
    // Fallback to full catalog if no item in frequentCatalog matched ALL tokens
    if (!hasFullMatchInFreq && q.length >= 3) {
      fastHits = runSearch(catalog);
    }

    return fastHits
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((x) => x.item);
  }

  function uid() {
    return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function roundQty(n) {
    return Math.round((Number(n) || 0) * 1000) / 1000;
  }

  function createDefaultPole() {
    return {
      id: uid(),
      polePhotoDataUrl: "",
      currentConfig: "",
      currentConductor: "",
      currentWireSize: "",
      meterCount: 0,
      newPoleSize: "",
      newPoleHead: "",
      linePostQty: 0,
      includeWire50: false,
      withFoundation: false,
      withFoundationLV: false,
      catId: "HV_03.1",
      items: [],
    };
  }

  function createEmptyJob() {
    return {
      id: uid(),
      meta: { jobName: "", reqNo: "" },
      poles: [createDefaultPole()],
      extraItems: [],
    };
  }

  let jobsStore = {
    activeJobId: "",
    jobs: [createEmptyJob()],
  };
  jobsStore.activeJobId = jobsStore.jobs[0].id;

  let state = jobsStore.jobs[0];

  const expandedSetIds = new Set();

  const $ = (id) => document.getElementById(id);

  function init() {
    populateCategorySelects();
    loadState();
    bindGlobalEvents();
    renderJobSelector();
    renderAll();
  }

  function populateCategorySelects() {
    document.querySelectorAll("select.cat-select").forEach((sel) => {
      sel.innerHTML = CATEGORIES.map(
        (c) => `<option value="${c.id}">${c.label}</option>`
      ).join("");
      sel.value = "HV_03.1";
    });
  }

  function normalizePoles(poles) {
    if (!Array.isArray(poles) || poles.length === 0) return [createDefaultPole()];
    return poles.map((p) => {
      if (p.newPoleHead === "20214") p.newPoleHead = "BA_12";
      if (p.newPoleHead === "20235") p.newPoleHead = "BA_AL_12";
      if (p.linePostQty === undefined) p.linePostQty = 0;
      if (p.includeWire50 === undefined) p.includeWire50 = false;
      if (p.withFoundation === undefined) p.withFoundation = false;
      if (p.withFoundationLV === undefined) p.withFoundationLV = false;
      if (p.newPoleSize === undefined) p.newPoleSize = "";
      return p;
    });
  }

  function saveState() {
    try {
      const cleanJobs = jobsStore.jobs.map((job) => ({
        id: job.id,
        meta: job.meta || { jobName: "", reqNo: "" },
        poles: (job.poles || []).map((p) => ({
          ...p,
          polePhotoDataUrl:
            p.polePhotoDataUrl && p.polePhotoDataUrl.length > 200000 ? "" : p.polePhotoDataUrl,
        })),
        extraItems: job.extraItems || [],
      }));
      localStorage.setItem(
        JOBS_STORAGE_KEY,
        JSON.stringify({ activeJobId: jobsStore.activeJobId, jobs: cleanJobs })
      );
    } catch (e) {
      console.warn("Save state skipped:", e);
    }
  }

  function loadState() {
    try {
      const savedJobs = localStorage.getItem(JOBS_STORAGE_KEY);
      if (savedJobs) {
        const parsed = JSON.parse(savedJobs);
        if (Array.isArray(parsed.jobs) && parsed.jobs.length > 0) {
          jobsStore.jobs = parsed.jobs.map((j) => ({
            id: j.id || uid(),
            meta: j.meta || { jobName: "", reqNo: "" },
            poles: normalizePoles(j.poles),
            extraItems: Array.isArray(j.extraItems) ? j.extraItems : [],
          }));
          const found = jobsStore.jobs.find((j) => j.id === parsed.activeJobId);
          jobsStore.activeJobId = found ? found.id : jobsStore.jobs[0].id;
          state = jobsStore.jobs.find((j) => j.id === jobsStore.activeJobId);
        }
      } else {
        // Migrate old v2 single job if present
        const oldSaved = localStorage.getItem(STORAGE_KEY);
        if (oldSaved) {
          const parsed = JSON.parse(oldSaved);
          const migrated = createEmptyJob();
          if (parsed.meta) migrated.meta = { ...migrated.meta, ...parsed.meta };
          migrated.poles = normalizePoles(parsed.poles);
          if (Array.isArray(parsed.extraItems)) migrated.extraItems = parsed.extraItems;
          jobsStore = { activeJobId: migrated.id, jobs: [migrated] };
          state = migrated;
        }
      }
    } catch (e) {
      console.warn("Load state failed:", e);
    }
    syncActiveJobInputs();
  }

  function syncActiveJobInputs() {
    $("jobName").value = state.meta.jobName || "";
    $("reqNo").value = state.meta.reqNo || "";
  }

  function renderJobSelector() {
    const sel = $("jobSelector");
    const badge = $("jobCountBadge");
    if (!sel) return;
    sel.innerHTML = jobsStore.jobs
      .map((j, idx) => {
        const title = j.meta?.jobName?.trim() || `(ยังไม่ได้ตั้งชื่องาน)`;
        const polesCount = (j.poles || []).length;
        return `<option value="${escapeAttr(j.id)}">งานที่ ${idx + 1}: ${escapeHtml(title)} (${polesCount} ต้น)</option>`;
      })
      .join("");
    sel.value = jobsStore.activeJobId;
    if (badge) badge.textContent = `${jobsStore.jobs.length} งาน`;
    const delBtn = $("btnDeleteJob");
    if (delBtn) delBtn.disabled = jobsStore.jobs.length <= 1;
  }

  function createNewJobAndSwitch() {
    const newJob = createEmptyJob();
    jobsStore.jobs.push(newJob);
    jobsStore.activeJobId = newJob.id;
    state = newJob;
    saveState();
    syncActiveJobInputs();
    renderJobSelector();
    renderAll();
    $("jobName").focus();
  }

  function switchJob(jobId) {
    const target = jobsStore.jobs.find((j) => j.id === jobId);
    if (!target) return;
    jobsStore.activeJobId = target.id;
    state = target;
    saveState();
    syncActiveJobInputs();
    renderJobSelector();
    renderAll();
  }

  function deleteCurrentJob() {
    if (jobsStore.jobs.length <= 1) return;
    const title = state.meta?.jobName?.trim() || "งานปัจจุบัน";
    if (!confirm(`ต้องการลบ "${title}" ออกจากรายการงานหรือไม่?`)) return;
    jobsStore.jobs = jobsStore.jobs.filter((j) => j.id !== jobsStore.activeJobId);
    jobsStore.activeJobId = jobsStore.jobs[0].id;
    state = jobsStore.jobs[0];
    saveState();
    syncActiveJobInputs();
    renderJobSelector();
    renderAll();
  }

  function bindGlobalEvents() {
    ["jobName", "reqNo"].forEach((fid) => {
      $(fid).addEventListener("input", () => {
        state.meta[fid] = $(fid).value;
        saveState();
        renderJobSelector();
      });
    });

    $("btnNewJob").addEventListener("click", createNewJobAndSwitch);
    $("btnNewJobBar").addEventListener("click", createNewJobAndSwitch);
    $("btnDeleteJob").addEventListener("click", deleteCurrentJob);
    $("jobSelector").addEventListener("change", (e) => switchJob(e.target.value));

    $("btnAddPoleCard").addEventListener("click", () => {
      state.poles.push(createDefaultPole());
      saveState();
      renderJobSelector();
      renderAll();
    });

    $("btnExportExcel").addEventListener("click", exportToExcel);
    $("btnExportExcelBottom").addEventListener("click", exportToExcel);

    $("btnClearAll").addEventListener("click", () => {
      if (!confirm("ต้องการล้างข้อมูลเสาและอุปกรณ์ทั้งหมดในงานนี้หรือไม่?")) return;
      state.poles = [createDefaultPole()];
      state.extraItems = [];
      saveState();
      renderJobSelector();
      renderAll();
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest(".ac-input") && !e.target.closest("#floatingAcDropdown")) {
        hideFloatingDropdown();
      }
    });

    window.addEventListener("resize", hideFloatingDropdown);
    window.addEventListener(
      "scroll",
      (e) => {
        if (e.target && e.target.id === "floatingAcDropdown") return;
        hideFloatingDropdown();
      },
      true
    );
  }

  function getFloatingDropdown() {
    let dd = document.getElementById("floatingAcDropdown");
    if (!dd) {
      dd = document.createElement("div");
      dd.id = "floatingAcDropdown";
      dd.className = "autocomplete-dropdown hidden";
      document.body.appendChild(dd);
    }
    return dd;
  }

  function hideFloatingDropdown() {
    const dd = document.getElementById("floatingAcDropdown");
    if (dd) dd.classList.add("hidden");
  }

  function buildItemObject(catId, code, qtyNew, qtyRemove = 0, qtyReuse = 0, note = "", unitOverride = "") {
    const s = setMap.get(code);
    const m = matMap.get(code);
    const f = freqMap.get(code);
    const itemType = s ? "set" : "material";
    const name = s ? s.name : m ? m.name : f ? f.name : code;
    const unit = unitOverride || (s ? "ชุด" : m && m.unit ? m.unit : "ชิ้น");
    return {
      id: uid(),
      catId,
      code,
      name,
      unit,
      type: itemType,
      qtyNew: roundQty(qtyNew),
      qtyRemove: roundQty(qtyRemove),
      qtyReuse: roundQty(qtyReuse),
      note,
    };
  }

  function upsertIntoList(list, newItem) {
    const existing = list.find(
      (it) =>
        it.catId === newItem.catId &&
        it.code === newItem.code &&
        (it.note || "") === (newItem.note || "") &&
        it.unit === newItem.unit
    );
    if (existing) {
      existing.qtyNew = roundQty(existing.qtyNew + newItem.qtyNew);
      existing.qtyRemove = roundQty(existing.qtyRemove + newItem.qtyRemove);
      existing.qtyReuse = roundQty(existing.qtyReuse + newItem.qtyReuse);
    } else {
      list.push(newItem);
    }
  }

  function syncPoleFieldsFromDom(poleIdx) {
    const card = document.querySelector(`.pole-card[data-pole-idx="${poleIdx}"]`);
    const pole = state.poles[poleIdx];
    if (!card || !pole) return;
    card.querySelectorAll(".pole-field").forEach((el) => {
      pole[el.dataset.field] = el.value;
    });
    card.querySelectorAll(".pole-check").forEach((el) => {
      pole[el.dataset.field] = el.checked;
    });
  }

  function addPolePlanItems(poleIdx) {
    syncPoleFieldsFromDom(poleIdx);
    const pole = state.poles[poleIdx];
    if (!pole) return;
    const catId = pole.catId || "HV_03.1";
    if (pole.newPoleSize) {
      upsertIntoList(pole.items, buildItemObject(catId, pole.newPoleSize, 1, 0, 0, "เสาใหม่"));
    }
    if (pole.withFoundation) {
      upsertIntoList(pole.items, buildItemObject(catId, "14202", 1, 0, 0, "เทโคนแรงสูง"));
    }
    if (pole.withFoundationLV) {
      upsertIntoList(pole.items, buildItemObject(catId, "14201", 1, 0, 0, "เทโคนแรงต่ำ"));
    }

    const head = pole.newPoleHead;
    const lpQty = Number(pole.linePostQty) || 0;
    const isBA =
      head === "BA_12" ||
      head === "BA_14" ||
      head === "BA_AL_12" ||
      head === "BA_AL_14" ||
      head === "20214" ||
      head === "20235";

    if (isBA) {
      const isAlley = head === "BA_AL_12" || head === "BA_AL_14" || head === "20235";
      const is1430 = head === "BA_14" || head === "BA_AL_14";
      const setCode = isAlley ? "20235" : "20214";
      const setNote = is1430
        ? isAlley
          ? "เปลี่ยน 1010110207 เป็น 1010110209 และ 1010130001 เป็น 1010130003"
          : "เปลี่ยน 1010110203 เป็น 1010110204 และ 1010130002 เป็น 1010130003"
        : isAlley
        ? "ชุด BA AL (12.20 ม.)"
        : "ชุด BA (12.20 ม.)";

      upsertIntoList(pole.items, buildItemObject(catId, setCode, 1, 0, 0, setNote));

      if (lpQty > 0) {
        upsertIntoList(
          pole.items,
          buildItemObject(catId, "1030010002", lpQty, 0, 0, "จำนวนขึ้นอยู่กับหน้างาน")
        );
      }

      upsertIntoList(pole.items, buildItemObject(catId, "1010100000", 1, 0, 0, "ลวดผูกสาย"));

      const curvedQty = lpQty + 2;
      upsertIntoList(
        pole.items,
        buildItemObject(
          catId,
          "1010180201",
          curvedQty,
          0,
          0,
          `ตามจำนวน 1030010002 (${lpQty}) + อีก 2 ในชุด SET ${setCode}`
        )
      );

      if (pole.includeWire50) {
        upsertIntoList(
          pole.items,
          buildItemObject(catId, "1020050000", 0.1, 0, 0, "กรณีงานไม่มีสายแรงสูง", "กม.")
        );
      }

      if (!isAlley) {
        upsertIntoList(
          pole.items,
          buildItemObject(catId, "1010210304", -1, 0, 0, "หักออกจากชุด SET 20214")
        );
      }
    } else if (head === "LED_9" || head === "LED_12") {
      const targetCat = "SL_02.2";
      const boltCode = head === "LED_9" ? "1010110203" : "1010110204";
      const label = head === "LED_9" ? "ชุดโคมไฟ LED 20 W บนเสา 9" : "ชุดโคมไฟ LED 20 W บนเสา 12.20";
      upsertIntoList(pole.items, buildItemObject(targetCat, "1070010400", 1, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, "1010180100", 2, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, boltCode, 1, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, "1020320010", 2, 0, 0, label));
    } else if (head) {
      upsertIntoList(pole.items, buildItemObject(catId, head, 1, 0, 0, "ชุดหัวเสาใหม่"));
    }

    saveState();
    renderAll();
  }

  function applyBAPreset() {
    if (!$("jobName").value.trim()) {
      $("jobName").value = "ขยายเขตระบบจำหน่าย 22 kV เปลี่ยนเสา 12.20 ม. ชุด BA + Line Post + สาย 50";
      state.meta.jobName = $("jobName").value;
      renderJobSelector();
    }
    if (state.poles.length === 0) state.poles.push(createDefaultPole());
    const p = state.poles[0];
    p.newPoleSize = "1000010012";
    p.newPoleHead = "BA_12";
    p.linePostQty = 2;
    p.includeWire50 = true;
    p.withFoundation = true;
    p.catId = "HV_03.1";
    addPolePlanItems(0);
  }

  function updateWireCalc() {
    const phases = Number($("wirePhaseCount").value) || 1;
    const span = Number($("wireSpanLen").value) || 0;
    const slack = Number($("wireSlackPct").value) || 0;
    const mode = $("wireUnitMode").value;
    const totalMeters = phases * span * (1 + slack / 100);
    const totalKm = totalMeters / 1000;
    $("wireCalcPreview").textContent =
      mode === "km"
        ? `${roundQty(totalKm)} กม. (${roundQty(totalMeters)} ม.)`
        : `${roundQty(totalMeters)} ม. (${roundQty(totalKm)} กม.)`;
  }

  function addWireToBOQ() {
    const code = $("wireMaterialSelect").value;
    const catId = $("wireCat").value;
    const phases = Number($("wirePhaseCount").value) || 1;
    const span = Number($("wireSpanLen").value) || 0;
    const slack = Number($("wireSlackPct").value) || 0;
    const mode = $("wireUnitMode").value;
    const totalMeters = phases * span * (1 + slack / 100);
    const qty = mode === "km" ? roundQty(totalMeters / 1000) : roundQty(totalMeters);
    const unitLabel = mode === "km" ? "กม." : "ม.";
    const note = `สายแยกจากเสา (${phases} เส้น x ${span} ม. + เผื่อ ${slack}%)`;
    upsertIntoList(state.extraItems, buildItemObject(catId, code, qty, 0, 0, note, unitLabel));
    saveState();
    renderAll();
  }

  function addBlankPoleItem(poleIdx) {
    const pole = state.poles[poleIdx];
    if (!pole) return;
    const newId = uid();
    pole.items.push({
      id: newId,
      catId: pole.catId || "HV_03.1",
      code: "",
      name: "",
      unit: "ชิ้น",
      type: "material",
      qtyNew: 0,
      qtyRemove: 0,
      qtyReuse: 0,
      note: "",
    });
    saveState();
    renderAll();
    const inp = document.querySelector(`.ac-input[data-id="${newId}"]`);
    if (inp) inp.focus();
  }

  function addBlankExtraRow(catId) {
    const newId = uid();
    state.extraItems.push({
      id: newId,
      catId,
      code: "",
      name: "",
      unit: "ชิ้น",
      type: "material",
      qtyNew: 1,
      qtyRemove: 0,
      qtyReuse: 0,
      note: "",
    });
    saveState();
    renderAll();
    const inp = document.querySelector(`#boqContainer .ac-input[data-id="${newId}"]`);
    if (inp) inp.focus();
  }

  function renderOptions(list, selectedVal) {
    return list
      .map(
        ([val, text]) =>
          `<option value="${escapeAttr(val)}" ${val === selectedVal ? "selected" : ""}>${escapeHtml(text)}</option>`
      )
      .join("");
  }

  function renderAll() {
    renderPoles();
    renderSummary();
  }

  function renderPoles() {
    const container = $("polesContainer");
    container.innerHTML = state.poles
      .map((pole, pIdx) => {
        const catOptions = CATEGORIES.map(
          (c) => `<option value="${c.id}" ${c.id === pole.catId ? "selected" : ""}>${c.label}</option>`
        ).join("");

        return `
          <div class="pole-card" data-pole-idx="${pIdx}">
            <div class="pole-card-head">
              <div class="pole-card-title">
                <span>เสาต้นที่ ${pIdx + 1}</span>
                <span class="pill pill-purple">${pole.items.length} อุปกรณ์</span>
              </div>
              <div class="boq-head-actions">
                ${
                  state.poles.length > 1
                    ? `<button type="button" class="btn btn-danger btn-sm btn-del-pole" data-pidx="${pIdx}">ลบต้นนี้</button>`
                    : ""
                }
              </div>
            </div>
            <div class="pole-card-body">
              <div class="grid-2">
                <!-- สภาพเสาปัจจุบัน -->
                <div class="sub-panel">
                  <h4 class="panel-title">สภาพเสาปัจจุบัน (ต้นที่ ${pIdx + 1})</h4>
                  <div class="form-grid">
                    <div class="form-group">
                      <label>รูปแบบติดตั้งตอนนี้</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentConfig">
                        ${renderOptions(CURRENT_CONFIGS, pole.currentConfig)}
                      </select>
                    </div>
                    <div class="form-group">
                      <label>จำนวนมิเตอร์ที่ติดตั้งอยู่ (เครื่อง)</label>
                      <input type="number" min="0" class="pole-field" data-pidx="${pIdx}" data-field="meterCount" value="${pole.meterCount ?? 0}" />
                    </div>
                    <div class="form-group">
                      <label>ชนิดสายที่พาดอยู่</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentConductor">
                        ${renderOptions(CONDUCTOR_TYPES, pole.currentConductor)}
                      </select>
                    </div>
                    <div class="form-group">
                      <label>ขนาดสายที่พาดอยู่</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentWireSize">
                        ${renderOptions(WIRE_SIZES, pole.currentWireSize)}
                      </select>
                    </div>
                    <div class="form-group span-2">
                      <label>รูปเสาปัจจุบัน</label>
                      <input type="file" accept="image/*" class="pole-photo-input" data-pidx="${pIdx}" />
                    </div>
                  </div>
                  ${
                    pole.polePhotoDataUrl
                      ? `<div class="photo-preview">
                           <img src="${pole.polePhotoDataUrl}" alt="รูปเสาต้นที่ ${pIdx + 1}" />
                           <button type="button" class="btn btn-sm btn-ghost btn-del-pole-photo" data-pidx="${pIdx}">ลบรูป</button>
                         </div>`
                      : ""
                  }
                </div>

                <!-- เปลี่ยนเป็นเสาใหม่ -->
                <div class="sub-panel">
                  <h4 class="panel-title">เปลี่ยนเป็นเสาใหม่ &amp; ชุดหัวเสาใหม่ (ต้นที่ ${pIdx + 1})</h4>
                  <div class="form-grid">
                    <div class="form-group">
                      <label>ขนาดเสาใหม่</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="newPoleSize">
                        ${renderOptions(NEW_POLE_SIZES, pole.newPoleSize)}
                      </select>
                    </div>
                    <div class="form-group">
                      <label>ลงหมวดงาน</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="catId">
                        ${catOptions}
                      </select>
                    </div>
                    <div class="form-group span-2">
                      <label>หัวเสาใหม่ (เลือกชุด Set / ชุด BA)</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="newPoleHead">
                        ${renderOptions(NEW_POLE_HEADS, pole.newPoleHead)}
                      </select>
                    </div>
                    <div class="form-group">
                      <label>จำนวน Line Post (<code>1030010002</code>)</label>
                      <input type="number" min="0" class="pole-field" data-pidx="${pIdx}" data-field="linePostQty" value="${pole.linePostQty ?? 0}" />
                    </div>
                    <div class="form-group checks-col">
                      <label class="checkbox-label">
                        <input type="checkbox" class="pole-check" data-pidx="${pIdx}" data-field="withFoundation" ${pole.withFoundation ? "checked" : ""} />
                        <span>เทโคนแรงสูง (<code>14202</code>)</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" class="pole-check" data-pidx="${pIdx}" data-field="withFoundationLV" ${pole.withFoundationLV ? "checked" : ""} />
                        <span>เทโคนแรงต่ำ (<code>14201</code>)</span>
                      </label>
                      <label class="checkbox-label">
                        <input type="checkbox" class="pole-check" data-pidx="${pIdx}" data-field="includeWire50" ${pole.includeWire50 ? "checked" : ""} />
                        <span>รวมสาย 50 (<code>1020050000</code> 0.1 กม.)</span>
                      </label>
                    </div>
                  </div>
                  <div class="action-row">
                    <button type="button" class="btn btn-primary btn-sm btn-apply-pole-plan" data-pidx="${pIdx}">
                      + เพิ่มต้นเสา/หัวเสา
                    </button>
                  </div>
                </div>
              </div>

              <!-- ตารางอุปกรณ์บนเสาต้นนี้ (ติดตั้งใหม่ / รื้อถอน / นำกลับมาใช้) -->
              <div class="pole-items-box">
                <div class="pole-items-head">
                  <strong>รายการอุปกรณ์บนเสาต้นที่ ${pIdx + 1} (ติดตั้งใหม่ / รื้อถอน / นำกลับมาใช้ใหม่)</strong>
                </div>
                <div class="table-wrap">
                  <table class="data-table">
                    <thead>
                      <tr>
                        <th style="width:42px;">ที่</th>
                        <th>รายการอุปกรณ์ (พิมพ์ค้นหาคำใกล้เคียง)</th>
                        <th style="width:110px;">รหัสพัสดุ</th>
                        <th style="width:65px;">หน่วย</th>
                        <th style="width:82px;" class="num">ติดตั้งใหม่</th>
                        <th style="width:82px;" class="num">รื้อถอน</th>
                        <th style="width:88px;" class="num">นำกลับมาใช้</th>
                        <th style="width:155px;min-width:155px;">หมวดงาน</th>
                        <th style="width:130px;">หมายเหตุ</th>
                        <th style="width:120px;">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody>
                      ${
                        pole.items.length === 0
                          ? `<tr><td colspan="10" style="text-align:center;color:#64748b;padding:12px;">ยังไม่มีอุปกรณ์บนต้นนี้ — กด <strong>"+ เพิ่มต้นเสา/หัวเสา"</strong> หรือ <strong>"+ เพิ่มอุปกรณ์บนเสานี้"</strong></td></tr>`
                          : pole.items
                              .map((it, idx) => {
                                const itemCatOpts = CATEGORIES.map(
                                  (c) => `<option value="${c.id}" ${c.id === it.catId ? "selected" : ""}>${c.label}</option>`
                                ).join("");
                                const isSet = it.type === "set" && it.code && setMap.has(it.code);
                                const isExpanded = isSet && expandedSetIds.has(it.id);
                                const expandBtn = isSet
                                  ? `<button type="button" class="btn btn-ghost btn-sm btn-toggle-set" data-id="${it.id}">${isExpanded ? "ซ่อน" : "ดูชุดSET"}</button>`
                                  : "";
                                const setInfo = isExpanded ? setMap.get(it.code) : null;
                                const detailRow =
                                  setInfo && setInfo.items && setInfo.items.length > 0
                                    ? `<tr class="set-detail-row">
                                         <td colspan="10" style="background:#f8fafc;padding:8px 16px;">
                                           <div style="font-size:12px;color:#334155;">
                                             <strong>ไส้ในชุด SET ${escapeHtml(it.code)} (${setInfo.items.length} รายการ):</strong>
                                             <div style="margin-top:4px;display:grid;grid-template-columns:repeat(auto-fill,minmax(320px,1fr));gap:4px 14px;">
                                               ${setInfo.items
                                                 .map(
                                                   (sub) =>
                                                     `<div>• <code>${escapeHtml(sub.code)}</code> ${escapeHtml(sub.name)} — <strong>${roundQty(sub.qty * (Number(it.qtyNew) || 1))}</strong> ${escapeHtml(sub.unit)}</div>`
                                                 )
                                                 .join("")}
                                             </div>
                                           </div>
                                         </td>
                                       </tr>`
                                    : "";
                                return `
                                  <tr>
                                    <td class="m-hide-mobile">${idx + 1}</td>
                                    <td class="m-full" data-label="ที่ ${idx + 1} · รหัส ${escapeHtml(it.code || "-")} (${escapeHtml(it.unit)})">
                                      <div class="autocomplete-wrap">
                                        <input type="text" class="inline-input ac-input" data-scope="pole" data-pidx="${pIdx}" data-id="${it.id}" placeholder="พิมพ์ค้นหา เช่น เสา, เทโคน, BA, รื้อ..." value="${escapeAttr(it.name)}" />
                                      </div>
                                    </td>
                                    <td class="m-hide-mobile" data-label="รหัสพัสดุ"><code>${escapeHtml(it.code || "-")}</code></td>
                                    <td class="m-hide-mobile" data-label="หน่วย">${escapeHtml(it.unit)}</td>
                                    <td class="num" data-label="ติดตั้งใหม่"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyNew" value="${it.qtyNew}" /></td>
                                    <td class="num" data-label="รื้อถอน"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyRemove" value="${it.qtyRemove}" /></td>
                                    <td class="num" data-label="นำกลับมาใช้"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyReuse" value="${it.qtyReuse}" /></td>
                                    <td class="m-full" data-label="หมวดงาน">
                                      <select class="inline-input pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="catId">
                                        ${itemCatOpts}
                                      </select>
                                    </td>
                                    <td class="m-full" data-label="หมายเหตุ"><input type="text" class="inline-input pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="note" value="${escapeAttr(it.note || "")}" /></td>
                                    <td class="m-actions">
                                      ${expandBtn}
                                      <button type="button" class="btn btn-danger btn-sm btn-del-pole-item" data-pidx="${pIdx}" data-id="${it.id}">ลบ</button>
                                    </td>
                                  </tr>
                                  ${detailRow}
                                `;
                              })
                              .join("")
                      }
                    </tbody>
                  </table>
                </div>
                <div class="pole-items-footer">
                  <button type="button" class="btn btn-primary btn-sm btn-add-pole-item" data-pidx="${pIdx}">
                    + เพิ่มอุปกรณ์บนเสานี้
                  </button>
                  ${
                    pole.items.length > 0
                      ? `<button type="button" class="btn btn-danger btn-sm btn-clear-pole-items" data-pidx="${pIdx}">🗑️ ลบอุปกรณ์ทั้งหมด</button>`
                      : ""
                  }
                </div>
              </div>
            </div>
          </div>
        `;
      })
      .join("");

    // Bind pole meta events
    container.querySelectorAll(".pole-field").forEach((el) => {
      const handler = () => {
        const p = state.poles[Number(el.dataset.pidx)];
        if (p) {
          p[el.dataset.field] = el.value;
          saveState();
        }
      };
      el.addEventListener("input", handler);
      el.addEventListener("change", handler);
    });

    container.querySelectorAll(".pole-check").forEach((el) => {
      el.addEventListener("change", () => {
        const p = state.poles[Number(el.dataset.pidx)];
        if (p) {
          p[el.dataset.field] = el.checked;
          saveState();
        }
      });
    });

    container.querySelectorAll(".pole-photo-input").forEach((inp) => {
      inp.addEventListener("change", (e) => {
        const file = e.target.files[0];
        const pIdx = Number(inp.dataset.pidx);
        if (!file || !state.poles[pIdx]) return;
        const reader = new FileReader();
        reader.onload = () => {
          state.poles[pIdx].polePhotoDataUrl = reader.result;
          saveState();
          renderPoles();
        };
        reader.readAsDataURL(file);
      });
    });

    container.querySelectorAll(".btn-del-pole-photo").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.pidx);
        if (state.poles[pIdx]) {
          state.poles[pIdx].polePhotoDataUrl = "";
          saveState();
          renderPoles();
        }
      });
    });

    container.querySelectorAll(".btn-apply-pole-plan").forEach((btn) => {
      btn.addEventListener("click", () => addPolePlanItems(Number(btn.dataset.pidx)));
    });

    container.querySelectorAll(".btn-del-pole").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.pidx);
        state.poles.splice(pIdx, 1);
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll(".btn-add-pole-item").forEach((btn) => {
      btn.addEventListener("click", () => addBlankPoleItem(Number(btn.dataset.pidx)));
    });

    container.querySelectorAll(".btn-clear-pole-items").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.pidx);
        const p = state.poles[pIdx];
        if (!p || p.items.length === 0) return;
        p.items = [];
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll(".pole-item-field").forEach((inp) => {
      inp.addEventListener("change", () => {
        const p = state.poles[Number(inp.dataset.pidx)];
        const item = p && p.items.find((x) => x.id === inp.dataset.id);
        if (!item) return;
        const f = inp.dataset.field;
        item[f] = f === "note" || f === "catId" ? inp.value : roundQty(inp.value);
        saveState();
        renderSummary();
      });
    });

    container.querySelectorAll(".btn-del-pole-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = state.poles[Number(btn.dataset.pidx)];
        if (!p) return;
        p.items = p.items.filter((x) => x.id !== btn.dataset.id);
        saveState();
        renderAll();
      });
    });

    container.querySelectorAll(".btn-toggle-set").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (expandedSetIds.has(id)) expandedSetIds.delete(id);
        else expandedSetIds.add(id);
        renderPoles();
      });
    });

    bindAutocompleteInputs(container);
  }

  function getAllBoqRecords() {
    const records = [];
    state.poles.forEach((pole, pIdx) => {
      pole.items.forEach((it) => {
        records.push({
          ...it,
          _sourceType: "pole",
          _poleIdx: pIdx,
          _sourceLabel: `ต้นที่ ${pIdx + 1}`,
          _ref: it,
        });
      });
    });
    state.extraItems.forEach((it) => {
      records.push({
        ...it,
        _sourceType: "extra",
        _poleIdx: -1,
        _sourceLabel: "เพิ่มเติม",
        _ref: it,
      });
    });
    return records;
  }

  function renderBOQ() {
    const container = $("boqContainer");
    const allRecords = getAllBoqRecords();
    $("boqTotalItemsBadge").textContent = `${allRecords.length} รายการ`;

    const activeCats = CATEGORIES.filter((cat) =>
      allRecords.some((it) => it.catId === cat.id)
    );

    if (activeCats.length === 0) {
      container.innerHTML = `<div class="empty-hint">ยังไม่มีรายการในใบถอดประมาณการ — ใส่รายการจากข้อ 1 หรือกด <strong>"+ เพิ่มรายการในหมวดนี้"</strong> ด้านบนขวาครับ</div>`;
    } else {
      container.innerHTML = activeCats
        .map((cat) => {
          const items = allRecords.filter((it) => it.catId === cat.id);
          return `
            <div class="boq-section">
              <div class="boq-section-head">
                <h3>${cat.label}</h3>
                <div class="boq-head-actions">
                  <span class="pill pill-purple">${items.length} รายการ</span>
                  <button type="button" class="btn btn-primary btn-sm btn-add-row-cat" data-cat="${cat.id}">+ เพิ่ม</button>
                </div>
              </div>
              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th style="width:45px;">ที่</th>
                      <th>รายการอุปกรณ์ (พิมพ์ค้นหาคำใกล้เคียงได้เลย)</th>
                      <th style="width:115px;">รหัสพัสดุ</th>
                      <th style="width:65px;">หน่วย</th>
                      <th style="width:85px;" class="num">ติดตั้งใหม่</th>
                      <th style="width:85px;" class="num">รื้อถอน</th>
                      <th style="width:88px;" class="num">นำกลับมาใช้</th>
                      <th style="width:170px;">หมายเหตุ / ที่มา</th>
                      <th style="width:125px;">จัดการ</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${items
                      .map((it, idx) => {
                        const expandBtn =
                          it.type === "set" && it.code
                            ? `<button type="button" class="btn btn-ghost btn-sm btn-expand-boq" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}">แตกชุด</button>`
                            : "";
                        const sourceBadge =
                          it._sourceType === "pole"
                            ? `<span class="badge badge-set">${it._sourceLabel}</span>`
                            : "";
                        return `
                          <tr>
                            <td>${idx + 1}</td>
                            <td>
                              <div class="autocomplete-wrap">
                                <input type="text" class="inline-input ac-input" data-scope="boq" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}" placeholder="พิมพ์ค้นหา เช่น เทโคน, BA 22..." value="${escapeAttr(it.name)}" />
                                <div class="autocomplete-dropdown hidden" id="ac-dd-boq-${it.id}"></div>
                              </div>
                            </td>
                            <td><code>${escapeHtml(it.code || "-")}</code></td>
                            <td>${escapeHtml(it.unit)}</td>
                            <td class="num"><input type="number" step="any" class="inline-input inline-num boq-edit-field" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}" data-field="qtyNew" value="${it.qtyNew}" /></td>
                            <td class="num"><input type="number" step="any" class="inline-input inline-num boq-edit-field" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}" data-field="qtyRemove" value="${it.qtyRemove}" /></td>
                            <td class="num"><input type="number" step="any" class="inline-input inline-num boq-edit-field" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}" data-field="qtyReuse" value="${it.qtyReuse}" /></td>
                            <td>
                              <div style="display:flex;align-items:center;gap:4px;">
                                ${sourceBadge}
                                <input type="text" class="inline-input boq-edit-field" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}" data-field="note" value="${escapeAttr(it.note || "")}" />
                              </div>
                            </td>
                            <td>
                              ${expandBtn}
                              <button type="button" class="btn btn-danger btn-sm btn-del-boq" data-source="${it._sourceType}" data-pidx="${it._poleIdx}" data-id="${it.id}">ลบ</button>
                            </td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>
          `;
        })
        .join("");

      container.querySelectorAll(".btn-add-row-cat").forEach((btn) => {
        btn.addEventListener("click", () => addBlankExtraRow(btn.dataset.cat));
      });

      container.querySelectorAll(".boq-edit-field").forEach((inp) => {
        inp.addEventListener("change", () => {
          const item = findSourceItem(inp.dataset.source, Number(inp.dataset.pidx), inp.dataset.id);
          if (!item) return;
          const f = inp.dataset.field;
          item[f] = f === "note" ? inp.value : roundQty(inp.value);
          saveState();
          if (inp.dataset.source === "pole") renderPoles();
          renderSummary();
        });
      });

      container.querySelectorAll(".btn-del-boq").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (btn.dataset.source === "pole") {
            const p = state.poles[Number(btn.dataset.pidx)];
            if (p) p.items = p.items.filter((x) => x.id !== btn.dataset.id);
          } else {
            state.extraItems = state.extraItems.filter((x) => x.id !== btn.dataset.id);
          }
          saveState();
          renderAll();
        });
      });

      container.querySelectorAll(".btn-expand-boq").forEach((btn) => {
        btn.addEventListener("click", () => {
          const list =
            btn.dataset.source === "pole"
              ? state.poles[Number(btn.dataset.pidx)]?.items
              : state.extraItems;
          if (list) expandSetInList(list, btn.dataset.id);
        });
      });

      bindAutocompleteInputs(container);
    }

    renderSummary();
  }

  function findSourceItem(sourceType, pIdx, itemId) {
    if (sourceType === "pole") {
      return state.poles[pIdx]?.items.find((x) => x.id === itemId);
    }
    return state.extraItems.find((x) => x.id === itemId);
  }

  function bindAutocompleteInputs(rootEl) {
    rootEl.querySelectorAll(".ac-input").forEach((inp) => {
      const scope = inp.dataset.scope;
      const id = inp.dataset.id;

      const showDropdown = () => {
        const dd = getFloatingDropdown();
        const matches = searchCatalog(inp.value, 18);
        if (matches.length === 0) {
          dd.innerHTML = `<div class="ac-item">ไม่พบรายการที่ตรงกัน</div>`;
        } else {
          dd.innerHTML = matches
            .map((m) => {
              const freqTag = m.isFrequent ? `<span class="badge badge-freq">⭐ ใช้บ่อย</span>` : "";
              const aliasTag = m.alias ? `<span class="badge badge-mat">🏷️ ${escapeHtml(m.alias)}</span>` : "";
              const typeTag = m.type === "set" ? `<span class="badge badge-set">SET</span>` : `<span class="badge badge-mat">พัสดุ</span>`;
              return `
                <div class="ac-item" data-code="${escapeAttr(m.code)}">
                  <div class="ac-title">
                    <span class="code-tag">${escapeHtml(m.code)}</span>
                    ${typeTag} ${freqTag} ${aliasTag}
                  </div>
                  <div class="ac-sub">${escapeHtml(m.name)} (${escapeHtml(m.unit)})</div>
                </div>
              `;
            })
            .join("");

          dd.querySelectorAll(".ac-item[data-code]").forEach((opt) => {
            opt.addEventListener("mousedown", (e) => {
              e.preventDefault();
              const selected = catalog.find((c) => c.code === opt.dataset.code);
              const targetItem =
                scope === "boq"
                  ? findSourceItem(inp.dataset.source, Number(inp.dataset.pidx), id)
                  : findSourceItem("pole", Number(inp.dataset.pidx), id);
              if (selected && targetItem) {
                targetItem.code = selected.code;
                targetItem.name = selected.name;
                targetItem.unit = selected.unit;
                targetItem.type = selected.type;
                saveState();
                hideFloatingDropdown();
                renderAll();
              }
            });
          });
        }

        // Position floating dropdown outside any overflow-clipped table wrapper
        const rect = inp.getBoundingClientRect();
        const ddWidth = Math.min(Math.max(rect.width, 360), window.innerWidth - 16);
        const left = Math.max(8, Math.min(rect.left, window.innerWidth - ddWidth - 8));
        const spaceBelow = window.innerHeight - rect.bottom - 10;
        const spaceAbove = rect.top - 10;

        dd.style.width = `${ddWidth}px`;
        dd.style.left = `${left}px`;
        if (spaceBelow >= 180 || spaceBelow >= spaceAbove) {
          dd.style.top = `${rect.bottom + 2}px`;
          dd.style.bottom = "auto";
          dd.style.maxHeight = `${Math.max(120, Math.min(280, spaceBelow))}px`;
        } else {
          dd.style.bottom = `${window.innerHeight - rect.top + 2}px`;
          dd.style.top = "auto";
          dd.style.maxHeight = `${Math.max(120, Math.min(280, spaceAbove))}px`;
        }
        dd.classList.remove("hidden");
      };

      let timer = null;
      inp.addEventListener("focus", showDropdown);
      inp.addEventListener("input", () => {
        const targetItem =
          scope === "boq"
            ? findSourceItem(inp.dataset.source, Number(inp.dataset.pidx), id)
            : findSourceItem("pole", Number(inp.dataset.pidx), id);
        if (targetItem) {
          targetItem.name = inp.value;
        }
        clearTimeout(timer);
        timer = setTimeout(showDropdown, 60);
      });
      inp.addEventListener("change", () => {
        saveState();
      });
    });
  }

  function expandSetInList(list, itemId) {
    const idx = list.findIndex((x) => x.id === itemId);
    if (idx === -1) return;
    const it = list[idx];
    const s = setMap.get(it.code);
    if (!s || !s.items || s.items.length === 0) return;

    list.splice(idx, 1);
    s.items.forEach((sub) => {
      upsertIntoList(
        list,
        buildItemObject(
          it.catId,
          sub.code,
          roundQty(sub.qty * it.qtyNew),
          roundQty(sub.qty * it.qtyRemove),
          roundQty(sub.qty * it.qtyReuse),
          `แตกจากชุด ${it.code}`
        )
      );
    });
    saveState();
    renderAll();
  }

  function getExpandedBom() {
    const bom = new Map();
    const allRecords = getAllBoqRecords();
    allRecords.forEach((it) => {
      if (!it.code) return;
      const s = setMap.get(it.code);
      if (s && s.items && s.items.length > 0) {
        s.items.forEach((sub) => {
          upsertBom(
            bom,
            sub.code,
            sub.name,
            sub.unit,
            sub.qty * it.qtyNew,
            sub.qty * it.qtyRemove,
            sub.qty * it.qtyReuse
          );
        });
      } else {
        upsertBom(bom, it.code, it.name, it.unit, it.qtyNew, it.qtyRemove, it.qtyReuse);
      }
    });
    return Array.from(bom.values());
  }

  function upsertBom(map, code, name, unit, qNew, qRem, qReuse, note = "") {
    if (!map.has(code)) {
      map.set(code, { code, name, unit, qtyNew: 0, qtyRemove: 0, qtyReuse: 0, notes: new Set() });
    }
    const rec = map.get(code);
    rec.qtyNew = roundQty(rec.qtyNew + qNew);
    rec.qtyRemove = roundQty(rec.qtyRemove + qRem);
    rec.qtyReuse = roundQty(rec.qtyReuse + qReuse);
    if (note && note.trim()) {
      rec.notes.add(note.trim());
    }
  }

  function renderSummary() {
    const container = $("mergedBoqPreview");
    if (!container) return;
    const allRecords = getAllBoqRecords();

    const sectionsHtml = CATEGORIES.map((cat) => {
      const rawItems = allRecords.filter((it) => it.catId === cat.id && it.code);
      if (rawItems.length === 0) return "";

      const mergedMap = new Map();
      rawItems.forEach((it) => {
        upsertBom(mergedMap, it.code, it.name, it.unit, it.qtyNew, it.qtyRemove, it.qtyReuse, it.note || "");
      });
      const mergedItems = Array.from(mergedMap.values());

      return `
        <div class="boq-section">
          <div class="boq-section-head">
            <h3>${escapeHtml(cat.label)}</h3>
            <span class="pill pill-purple">${mergedItems.length} รายการ</span>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th style="width:50px;">ที่</th>
                  <th style="width:125px;">รหัสพัสดุ</th>
                  <th>รายการอุปกรณ์</th>
                  <th style="width:75px;">หน่วย</th>
                  <th style="width:105px;" class="num">ติดตั้งใหม่</th>
                  <th style="width:105px;" class="num">รื้อถอน</th>
                  <th style="width:110px;" class="num">นำกลับมาใช้</th>
                  <th style="width:220px;">หมายเหตุ</th>
                </tr>
              </thead>
              <tbody>
                ${mergedItems
                  .map(
                    (it, idx) => `
                  <tr>
                    <td>${idx + 1}</td>
                    <td><code>${escapeHtml(it.code)}</code></td>
                    <td><strong>${escapeHtml(it.name)}</strong></td>
                    <td>${escapeHtml(it.unit)}</td>
                    <td class="num"><strong>${it.qtyNew}</strong></td>
                    <td class="num">${it.qtyRemove || "-"}</td>
                    <td class="num">${it.qtyReuse || "-"}</td>
                    <td>${escapeHtml(Array.from(it.notes || []).join(" / "))}</td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    })
      .filter(Boolean)
      .join("");

    container.innerHTML =
      sectionsHtml ||
      `<div class="empty-hint">ยังไม่มีรายการในใบถอดประมาณการรวม — เพิ่มอุปกรณ์บนเสาในข้อ 1 เพื่อดูยอดรวมที่นี่</div>`;
  }

  function exportToExcel() {
    if (typeof XLSX === "undefined") {
      alert("ไม่พบไลบรารี XLSX สำหรับ Export Excel");
      return;
    }

    const wb = XLSX.utils.book_new();

    // Sheet 1: ข้อมูลงานและรายต้นเสา
    const infoRows = [
      ["ข้อมูลงานประมาณการก่อสร้างขยายเขตระบบไฟฟ้า", ""],
      ["ชื่องาน / โครงการ", state.meta.jobName || "-"],
      ["เลขคำร้อง / WBS", state.meta.reqNo || "-"],
      ["จำนวนเสาที่บันทึกในข้อ 1 (ต้น)", state.poles.length],
      ["", ""],
      ["รายละเอียดรายต้นเสา", "รูปแบบติดตั้งเดิม", "ชนิดสายเดิม", "ขนาดสายเดิม", "มิเตอร์ (เครื่อง)", "ขนาดเสาใหม่", "หัวเสาใหม่", "เทโคน"],
    ];
    state.poles.forEach((p, idx) => {
      const foundations = [];
      if (p.withFoundation) foundations.push("เทโคนแรงสูง (14202)");
      if (p.withFoundationLV) foundations.push("เทโคนแรงต่ำ (14201)");
      const foundationText = foundations.length > 0 ? foundations.join(", ") : "ไม่เทโคน";
      infoRows.push([
        `ต้นที่ ${idx + 1}`,
        p.currentConfig || "-",
        p.currentConductor || "-",
        p.currentWireSize || "-",
        Number(p.meterCount) || 0,
        p.newPoleSize || "-",
        p.newPoleHead || "-",
        foundationText,
      ]);
    });
    const wsInfo = XLSX.utils.aoa_to_sheet(infoRows);
    wsInfo["!cols"] = [
      { wch: 30 },
      { wch: 24 },
      { wch: 28 },
      { wch: 16 },
      { wch: 16 },
      { wch: 16 },
      { wch: 16 },
      { wch: 34 },
    ];
    XLSX.utils.book_append_sheet(wb, wsInfo, "ข้อมูลงาน");

    // Sheet 2: ใบถอดประมาณการ (รวมรายการซ้ำภายในแผนกเดียวกัน และเว้นหมายเหตุ)
    const allRecords = getAllBoqRecords();
    const boqRows = [
      ["ใบถอดประมาณการ", "", "", "", "", "", "", ""],
      ["ที่", "รายการอุปกรณ์", "รหัสพัสดุ", "หน่วย", "ติดตั้งใหม่", "รื้อถอน", "นำกลับมาใช้", "หมายเหตุ"],
    ];
    CATEGORIES.forEach((cat) => {
      const rawItems = allRecords.filter((it) => it.catId === cat.id && it.code);
      if (rawItems.length === 0) return;

      const mergedMap = new Map();
      rawItems.forEach((it) => {
        upsertBom(mergedMap, it.code, it.name, it.unit, it.qtyNew, it.qtyRemove, it.qtyReuse, it.note || "");
      });
      const mergedItems = Array.from(mergedMap.values());

      boqRows.push(["", "", "", "", "", "", "", ""]);
      boqRows.push([cat.label, "", "", "", "", "", "", ""]);
      mergedItems.forEach((it, idx) => {
        boqRows.push([
          idx + 1,
          it.name,
          it.code,
          it.unit,
          it.qtyNew,
          it.qtyRemove || "",
          it.qtyReuse || "",
          Array.from(it.notes || []).join(" / "),
        ]);
      });
    });
    const wsBoq = XLSX.utils.aoa_to_sheet(boqRows);
    wsBoq["!cols"] = [
      { wch: 18 },
      { wch: 52 },
      { wch: 16 },
      { wch: 10 },
      { wch: 14 },
      { wch: 12 },
      { wch: 14 },
      { wch: 24 },
    ];
    XLSX.utils.book_append_sheet(wb, wsBoq, "ใบถอดประมาณการ");

    // Sheet 3: สรุปพัสดุรวม (แตกชุด Set แยกตามแผนก)
    const bomRows = [
      ["สรุปพัสดุรวมแยกตามแผนก (แตกไส้ในชุด Set แล้ว)", "", "", "", "", "", ""],
      ["ที่", "รหัสพัสดุ", "รายการอุปกรณ์", "หน่วย", "ติดตั้งใหม่", "รื้อถอน", "นำกลับมาใช้"],
    ];
    CATEGORIES.forEach((cat) => {
      const rawItems = allRecords.filter((it) => it.catId === cat.id && it.code);
      if (rawItems.length === 0) return;

      const catBom = new Map();
      rawItems.forEach((it) => {
        const s = setMap.get(it.code);
        if (s && s.items && s.items.length > 0) {
          s.items.forEach((sub) => {
            upsertBom(
              catBom,
              sub.code,
              sub.name,
              sub.unit,
              sub.qty * it.qtyNew,
              sub.qty * it.qtyRemove,
              sub.qty * it.qtyReuse
            );
          });
        } else {
          upsertBom(catBom, it.code, it.name, it.unit, it.qtyNew, it.qtyRemove, it.qtyReuse);
        }
      });

      bomRows.push(["", "", "", "", "", "", ""]);
      bomRows.push([cat.label, "", "", "", "", "", ""]);
      Array.from(catBom.values()).forEach((r, idx) => {
        bomRows.push([idx + 1, r.code, r.name, r.unit, r.qtyNew, r.qtyRemove || "", r.qtyReuse || ""]);
      });
    });
    const wsBom = XLSX.utils.aoa_to_sheet(bomRows);
    wsBom["!cols"] = [
      { wch: 16 },
      { wch: 16 },
      { wch: 56 },
      { wch: 10 },
      { wch: 14 },
      { wch: 12 },
      { wch: 14 },
    ];
    XLSX.utils.book_append_sheet(wb, wsBom, "สรุปพัสดุรวม_แตกชุด");

    const safeName = (state.meta.jobName || "ใบถอดประมาณการ")
      .replace(/[\\/:*?"<>|]/g, "_")
      .slice(0, 40);
    XLSX.writeFile(wb, `${safeName}.xlsx`);
  }

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
