(() => {
  const CATEGORIES = [
    { id: "HV_01.1", label: "แผนกแรงสูง 01.1", group: "แรงสูง" },
    { id: "HV_02.1", label: "แผนกแรงสูง 02.1", group: "แรงสูง" },
    { id: "HV_02.2", label: "แผนกแรงสูง 02.2", group: "แรงสูง" },
    { id: "HV_03.1", label: "แผนกแรงสูง 03.1", group: "แรงสูง" },
    { id: "TR_01.1", label: "แผนกหม้อแปลง 01.1", group: "หม้อแปลง" },
    { id: "TR_02.1", label: "แผนกหม้อแปลง 02.1", group: "หม้อแปลง" },
    { id: "TR_02.2", label: "แผนกหม้อแปลง 02.2", group: "หม้อแปลง" },
    { id: "LV_01.1", label: "แผนกแรงต่ำ 01.1", group: "แรงต่ำ" },
    { id: "LV_02.1", label: "แผนกแรงต่ำ 02.1", group: "แรงต่ำ" },
    { id: "LV_02.2", label: "แผนกแรงต่ำ 02.2", group: "แรงต่ำ" },
    { id: "SL_02.2", label: "แผนกไฟสาธารณะ 02.2", group: "ไฟสาธารณะ" },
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
    if (!freqMap.has(f.code)) freqMap.set(f.code, f);
  });

  const catalog = [];

  raw.sets.forEach((s) => {
    setMap.set(s.code, s);
    const freq = freqMap.get(s.code);
    catalog.push({
      type: "set",
      code: s.code,
      name: s.name || (freq ? freq.name : ""),
      unit: "ชุด",
      group: s.group,
      isFrequent: Boolean(freq),
      freqSheet: freq ? freq.sheet : "",
      items: s.items || [],
      searchBlob: buildSearchBlob(s.code, s.name, freq ? freq.name : ""),
    });
  });

  raw.materials.forEach((m) => {
    matMap.set(m.code, m);
    if (setMap.has(m.code)) return;
    const freq = freqMap.get(m.code);
    catalog.push({
      type: "material",
      code: m.code,
      name: m.name,
      unit: m.unit || "ชิ้น",
      status: m.status,
      reusable: m.reusable,
      isFrequent: Boolean(freq),
      freqSheet: freq ? freq.sheet : "",
      searchBlob: buildSearchBlob(m.code, m.name, freq ? freq.name : ""),
    });
  });

  function buildSearchBlob(code, name, extra) {
    let text = `${code} ${name || ""} ${extra || ""}`.toLowerCase();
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
    const tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.length === 0) {
      return frequentCatalog.slice(0, limit);
    }

    // Search strictly in frequentCatalog ("ใช้บ่อย") first for instant speed (< 0.2 ms)
    const runSearch = (pool) => {
      const hits = [];
      for (let i = 0; i < pool.length; i++) {
        const item = pool[i];
        const blob = item.searchBlob;
        const codeLower = item.code.toLowerCase();
        if (codeLower === q) {
          hits.push({ item, score: 1000 });
          continue;
        }
        if (codeLower.startsWith(q)) {
          hits.push({ item, score: 800 });
          continue;
        }
        let matched = 0;
        let score = 0;
        for (let t = 0; t < tokens.length; t++) {
          const tok = tokens[t];
          if (blob.includes(tok)) {
            matched++;
            score += codeLower.includes(tok) ? 120 : 80;
          }
        }
        if (matched > 0) {
          if (matched === tokens.length) score += 150;
          if (item.type === "set") score += 10;
          hits.push({ item, score });
        }
      }
      return hits;
    };

    let fastHits = runSearch(frequentCatalog);
    // Fallback to full catalog only if nothing matched in frequentCatalog and query >= 3 chars
    if (fastHits.length === 0 && q.length >= 3) {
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
      newPoleHead: "BA_12",
      linePostQty: 2,
      includeWire50: true,
      withFoundation: true,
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
      if (p.linePostQty === undefined) p.linePostQty = 2;
      if (p.includeWire50 === undefined) p.includeWire50 = true;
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

    $("btnPresetBA").addEventListener("click", applyBAPreset);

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
      if (!e.target.closest(".autocomplete-wrap")) {
        document.querySelectorAll(".autocomplete-dropdown").forEach((d) => d.classList.add("hidden"));
      }
    });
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
      upsertIntoList(pole.items, buildItemObject(catId, "14202", 1, 0, 0, "เทโคนเสา"));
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
      qtyNew: 1,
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
                      <input type="number" min="0" class="pole-field" data-pidx="${pIdx}" data-field="linePostQty" value="${pole.linePostQty ?? 2}" />
                    </div>
                    <div class="form-group checks-col">
                      <label class="checkbox-label">
                        <input type="checkbox" class="pole-check" data-pidx="${pIdx}" data-field="withFoundation" ${pole.withFoundation ? "checked" : ""} />
                        <span>รวมเทโคนเสา (<code>14202</code>)</span>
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
                  <div class="boq-head-actions">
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
                        <th style="width:140px;">หมวดงาน</th>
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
                                    <td>${idx + 1}</td>
                                    <td>
                                      <div class="autocomplete-wrap">
                                        <input type="text" class="inline-input ac-input" data-scope="pole" data-pidx="${pIdx}" data-id="${it.id}" placeholder="พิมพ์ค้นหา เช่น เสา, เทโคน, BA, รื้อ..." value="${escapeAttr(it.name)}" />
                                        <div class="autocomplete-dropdown hidden" id="ac-dd-${it.id}"></div>
                                      </div>
                                    </td>
                                    <td><code>${escapeHtml(it.code || "-")}</code></td>
                                    <td>${escapeHtml(it.unit)}</td>
                                    <td class="num"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyNew" value="${it.qtyNew}" /></td>
                                    <td class="num"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyRemove" value="${it.qtyRemove}" /></td>
                                    <td class="num"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyReuse" value="${it.qtyReuse}" /></td>
                                    <td>
                                      <select class="inline-input pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="catId">
                                        ${itemCatOpts}
                                      </select>
                                    </td>
                                    <td><input type="text" class="inline-input pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="note" value="${escapeAttr(it.note || "")}" /></td>
                                    <td>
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
      const ddId = scope === "boq" ? `ac-dd-boq-${id}` : `ac-dd-${id}`;

      const showDropdown = () => {
        const dd = document.getElementById(ddId);
        if (!dd) return;
        document.querySelectorAll(".autocomplete-dropdown").forEach((el) => {
          if (el !== dd) el.classList.add("hidden");
        });
        const matches = searchCatalog(inp.value, 18);
        if (matches.length === 0) {
          dd.innerHTML = `<div class="ac-item">ไม่พบรายการที่ตรงกัน</div>`;
        } else {
          dd.innerHTML = matches
            .map((m) => {
              const freqTag = m.isFrequent ? `<span class="badge badge-freq">⭐ ใช้บ่อย</span>` : "";
              const typeTag = m.type === "set" ? `<span class="badge badge-set">SET</span>` : `<span class="badge badge-mat">พัสดุ</span>`;
              return `
                <div class="ac-item" data-code="${escapeAttr(m.code)}">
                  <div class="ac-title">
                    <span class="code-tag">${escapeHtml(m.code)}</span>
                    ${typeTag} ${freqTag}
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
                renderAll();
              }
            });
          });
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

  function upsertBom(map, code, name, unit, qNew, qRem, qReuse) {
    if (!map.has(code)) {
      map.set(code, { code, name, unit, qtyNew: 0, qtyRemove: 0, qtyReuse: 0 });
    }
    const rec = map.get(code);
    rec.qtyNew = roundQty(rec.qtyNew + qNew);
    rec.qtyRemove = roundQty(rec.qtyRemove + qRem);
    rec.qtyReuse = roundQty(rec.qtyReuse + qReuse);
  }

  function renderSummary() {
    const allRecords = getAllBoqRecords();
    const grid = $("categorySummaryGrid");
    grid.innerHTML = CATEGORIES.map((cat) => {
      const items = allRecords.filter((it) => it.catId === cat.id);
      const totalNew = roundQty(items.reduce((acc, x) => acc + (x.qtyNew || 0), 0));
      return `
        <div class="summary-box ${items.length > 0 ? "has-items" : ""}">
          <div class="s-cat">${cat.label}</div>
          <div class="s-val">${items.length} <span style="font-size:13px;font-weight:500;">รายการ</span></div>
          <div class="s-sub">รวมจำนวนติดตั้งใหม่: ${totalNew}</div>
        </div>
      `;
    }).join("");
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
      infoRows.push([
        `ต้นที่ ${idx + 1}`,
        p.currentConfig || "-",
        p.currentConductor || "-",
        p.currentWireSize || "-",
        Number(p.meterCount) || 0,
        p.newPoleSize || "-",
        p.newPoleHead || "-",
        p.withFoundation ? "เทโคน (14202)" : "ไม่เทโคน",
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
      { wch: 18 },
    ];
    XLSX.utils.book_append_sheet(wb, wsInfo, "ข้อมูลงาน");

    // Sheet 2: ใบถอดประมาณการ
    const allRecords = getAllBoqRecords();
    const boqRows = [
      ["ใบถอดประมาณการ", "", "", "", "", "", "", ""],
      ["ที่", "รายการอุปกรณ์", "รหัสพัสดุ", "หน่วย", "ติดตั้งใหม่", "รื้อถอน", "นำกลับมาใช้", "หมายเหตุ"],
    ];
    CATEGORIES.forEach((cat) => {
      const items = allRecords.filter((it) => it.catId === cat.id);
      if (items.length === 0) return;
      boqRows.push(["", "", "", "", "", "", "", ""]);
      boqRows.push([cat.label, "", "", "", "", "", "", ""]);
      items.forEach((it, idx) => {
        const noteText =
          it._sourceType === "pole"
            ? `[${it._sourceLabel}] ${it.note || ""}`.trim()
            : it.note || "";
        boqRows.push([
          idx + 1,
          it.name,
          it.code,
          it.unit,
          it.qtyNew,
          it.qtyRemove || "",
          it.qtyReuse || "",
          noteText,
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
      { wch: 34 },
    ];
    XLSX.utils.book_append_sheet(wb, wsBoq, "ใบถอดประมาณการ");

    // Sheet 3: สรุปแยกตามหมวด
    const catSumRows = [
      ["สรุปผลลัพธ์แยกตามหมวดงาน", "", "", "", ""],
      ["หมวดงาน", "กลุ่มงาน", "จำนวนรายการ", "รวมติดตั้งใหม่", "รวมรื้อถอน"],
    ];
    CATEGORIES.forEach((cat) => {
      const items = allRecords.filter((it) => it.catId === cat.id);
      const sumNew = roundQty(items.reduce((a, b) => a + (b.qtyNew || 0), 0));
      const sumRem = roundQty(items.reduce((a, b) => a + (b.qtyRemove || 0), 0));
      catSumRows.push([cat.label, cat.group, items.length, sumNew, sumRem]);
    });
    const wsCat = XLSX.utils.aoa_to_sheet(catSumRows);
    wsCat["!cols"] = [{ wch: 24 }, { wch: 16 }, { wch: 16 }, { wch: 18 }, { wch: 16 }];
    XLSX.utils.book_append_sheet(wb, wsCat, "สรุปแยกตามหมวด");

    // Sheet 4: สรุปพัสดุรวม
    const expanded = getExpandedBom();
    const bomRows = [
      ["สรุปพัสดุรวมทุกหมวด (แตกไส้ในชุด Set แล้ว)", "", "", "", "", "", ""],
      ["ที่", "รหัสพัสดุ", "รายการอุปกรณ์", "หน่วย", "ติดตั้งใหม่", "รื้อถอน", "นำกลับมาใช้"],
    ];
    expanded.forEach((r, idx) => {
      bomRows.push([idx + 1, r.code, r.name, r.unit, r.qtyNew, r.qtyRemove || "", r.qtyReuse || ""]);
    });
    const wsBom = XLSX.utils.aoa_to_sheet(bomRows);
    wsBom["!cols"] = [
      { wch: 8 },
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
