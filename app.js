(() => {
  const raw = window.PEA_DATA || { materials: [], sets: [], frequent: [], customSets: [] };
  const customTrSets = (raw.customSets || []).filter((cs) => cs.title && cs.title.includes("หม้อแปลง"));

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

  const CURRENT_POLE_SIZES = [
    ["", "-- เลือกขนาดเสาเดิม --"],
    ["1000010001", "8 ม."],
    ["1000010002", "9 ม."],
    ["1000010004", "12 ม."],
    ["1000010012", "12.20 ม."],
    ["1000010006", "14 ม."],
    ["1000010013", "14.30 ม."],
  ];

  const CURRENT_CONFIGS = [
    ["", "-- ไม่มี / ไม่เลือก --"],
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
  ];

  const CURRENT_LV_CONFIGS = [
    ["", "-- ไม่มี / ไม่เลือก --"],
    ["CV", "CV"],
    ["R2SP", "R2SP"],
    ["R3SP", "R3SP"],
    ["R4SP", "R4SP"],
    ["R2 DE", "R2 DE (เข้ามุม/ปลายสาย)"],
    ["R2 DDE", "R2 DDE (ดึงสาย 2 ด้าน)"],
    ["R4 DE", "R4 DE (เข้ามุม/ปลายสาย)"],
    ["R4 DDE", "R4 DDE (ดึงสาย 2 ด้าน)"],
  ];

  const METER_SIZE_OPTIONS = [
    ["", "-- ขนาด --"],
    ["5(15)", "5(15)"],
    ["15(45)", "15(45)"],
    ["30(100)", "30(100)"],
    ["5(100)", "5(100)"],
  ];

  const CONDUCTOR_TYPES = [
    ["", "-- เลือกชนิดสาย --"],
    ["ACSR", "ACSR"],
    ["SAC", "SAC"],
    ["AL หุ้มฉนวนแรงต่ำ 1 เฟส 2 สาย", "AL หุ้มฉนวนแรงต่ำ 1 เฟส 2 สาย"],
    ["AL หุ้มฉนวนแรงต่ำ 3 เฟส 4 สาย", "AL หุ้มฉนวนแรงต่ำ 3 เฟส 4 สาย"],
  ];

  const WIRE_SIZES = [
    ["", "-- เลือกขนาดสาย --"],
    ["50 sq.mm.", "50 sq.mm."],
    ["95 sq.mm.", "95 sq.mm."],
    ["95/50 sq.mm.", "95/50 sq.mm."],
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
    ["BA_12", "หัวเสา BA บนเสา 12.20"],
    ["BA_14", "หัวเสา BA บนเสา 14.30"],
    ["BA_AL_12", "หัวเสา BA AL บนเสา 12.20"],
    ["BA_AL_14", "หัวเสา BA AL บนเสา 14.30"],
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
    ...customTrSets.map((cs, idx) => [`CUSTOM_TR_${idx}`, `${cs.title} [ชุดSETทำเอง]`]),
  ];

  function formatTrQuickLabel(title) {
    const m = title.match(/(\d+\s*kVA).*?(แขวน|นั่งร้าน).*?(X-ARM|A-ARM)/i);
    if (!m) return "+ " + title.replace(" บ้านจัดสรร", "");
    const arm = m[3].toUpperCase().startsWith("X") ? "X" : "A";
    return `+ ${m[1].replace(/\s+/g, "")} ${m[2]} ${arm}`;
  }

  const ESTATE_DEPTS = [
    {
      key: "HV",
      title: "แผนกแรงสูง",
      defaultCat: "HV_03.1",
      catIds: ["HV_01.1", "HV_02.1", "HV_02.2", "HV_03.1"],
      quickPicks: [
        { label: "+ เสา 12.20 ม.", code: "1000010012" },
        { label: "+ เสา 14.30 ม.", code: "1000010013" },
        { label: "+ เทโคนแรงสูง (14202)", code: "14202" },
        { label: "+ BA บนเสา 12.20", code: "BA_12" },
        { label: "+ BA บนเสา 14.30", code: "BA_14" },
        { label: "+ BA AL บนเสา 12.20", code: "BA_AL_12" },
        { label: "+ BA AL บนเสา 14.30", code: "BA_AL_14" },
      ],
    },
    {
      key: "TR",
      title: "แผนกหม้อแปลง",
      defaultCat: "TR_02.1",
      catIds: ["TR_01.1", "TR_02.1", "TR_02.2"],
      quickPicks: customTrSets.map((cs, idx) => ({
        label: formatTrQuickLabel(cs.title),
        code: `CUSTOM_TR_${idx}`,
      })),
    },
    {
      key: "LV",
      title: "แผนกแรงต่ำ",
      defaultCat: "LV_02.1",
      catIds: ["LV_01.1", "LV_02.1", "LV_02.2"],
      quickPicks: [
        { label: "+ เสา 9 ม.", code: "1000010002" },
        { label: "+ เทโคนแรงต่ำ (14201)", code: "14201" },
        { label: "+ เสา 12.20 ม.", code: "1000010012" },
        { label: "+ เทโคนแรงสูง (14202)", code: "14202" },
        { label: "+ R4SP เสา 9 (10001)", code: "10001" },
        { label: "+ R4DE95 เสา 9 (10005)", code: "10005" },
        { label: "+ R4DDE95 เสา 9 (10053)", code: "10053" },
        { label: "+ R4SP 12.20 (10401)", code: "10401" },
        { label: "+ R4DE95 12.20 (10405)", code: "10405" },
        { label: "+ R4DDE95 12.20 (10453)", code: "10453" },
      ],
    },
    {
      key: "SL",
      title: "แผนกไฟสาธารณะ",
      defaultCat: "SL_02.2",
      catIds: ["SL_02.2"],
      quickPicks: [
        { label: "+ ชุดโคมไฟ LED 20 W (เสา 9 ม.)", code: "LED_9" },
        { label: "+ ชุดโคมไฟ LED 20 W (เสา 12.20 ม.)", code: "LED_12" },
        { label: "+ Photo switch (14464)", code: "14464" },
        { label: "+ CVSP เสา 9 (10031)", code: "10031" },
        { label: "+ CVDE เสา 9 (10032)", code: "10032" },
        { label: "+ CVDDE เสา 9 (10071)", code: "10071" },
        { label: "+ CVSP 12.20 (10431)", code: "10431" },
        { label: "+ CVDE 12.20 (10432)", code: "10432" },
        { label: "+ CVDDE 12.20 (10471)", code: "10471" },
      ],
    },
  ];

  const SYNONYMS = [
    ["เสา", "pole concrete"],
    ["คอร", "concrete pole"],
    ["คอนกรีต", "concrete pole"],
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
    ["เคเบิลอากาศ", "aerial cable sac space"],
    ["sac", "aerial cable al 22 kv space"],
    ["สายsac", "aerial cable al 22 kv sac"],
    ["หม้อแปลง", "transformer"],
    ["ฟิวส์", "fuse cutout cut-out"],
    ["ล่อฟ้า", "lightning arrester"],
    ["ไฟสาธารณะ", "street light lamp"],
    ["มิเตอร์", "meter"],
    ["สายไฟ", "cable conductor wire"],
    ["acsr", "conductor al bare"],
  ];

  const STORAGE_KEY = "pea_boq_estimator_v2";
  const JOBS_STORAGE_KEY = "pea_boq_jobs_v3";
  const CLOUD_CONFIG_KEY = "pea_cloud_config_v1";

  const DEFAULT_CLOUD_CONFIG = {
    fbUrl: "https://estimatation-default-rtdb.asia-southeast1.firebasedatabase.app",
    roomId: "pea-main",
  };
  let cloudConfig = { ...DEFAULT_CLOUD_CONFIG };
  let cloudSyncTimer = null;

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

  const SAC_ALIASES = {
    "1020050000": "สาย SAC 50",
    "1020050001": "สาย SAC 95",
    "1020050002": "สาย SAC 120",
    "1020050003": "สาย SAC 150",
    "1020050004": "สาย SAC 185",
    "1020050005": "สาย SAC 240",
    "1020050200": "สาย TAC 3x50",
    "1020050202": "สาย TAC 3x120",
    "1020050203": "สาย TAC 3x185",
    "1020050204": "สาย TAC 3x240",
  };

  raw.materials.forEach((m) => {
    matMap.set(m.code, m);
    if (setMap.has(m.code)) return;
    const freq = freqMap.get(m.code);
    const alias = freq?.alias || SAC_ALIASES[m.code] || "";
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

    // Search full catalog whenever user types >= 2 chars so poles and non-frequent materials are never hidden
    const pool = q.length >= 2 ? catalog : frequentCatalog;
    const isPoleQuery = q.includes("เสา") || q.includes("pole") || q.includes("คอร");
    const isSacQuery = q.includes("sac") || q.includes("เคเบิลอากาศ");
    const runSearch = (list) => {
      const hits = [];
      for (let i = 0; i < list.length; i++) {
        const item = list[i];
        const blob = item.searchBlob;
        const codeLower = item.code.toLowerCase();
        const nameLower = (item.name || "").toLowerCase();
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
          // Prioritize actual concrete pole materials (10000100xx / POLE,CONCRETE) when searching for poles
          if (isPoleQuery && item.type === "material" && (/^100001/.test(item.code) || /^pole\s*,/.test(nameLower))) {
            score += 260;
          }
          // Prioritize SAC / 22 kV aerial cables when searching for SAC
          if (isSacQuery && item.type === "material" && (/^102005/.test(item.code) || nameLower.includes("aerial"))) {
            score += 220;
          }
          if (item.type === "set") score += 10;
          hits.push({ item, score, fullMatch });
        }
      }
      return hits;
    };

    const hits = runSearch(pool);
    return hits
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
      currentConfig: "",
      currentConductor: "",
      currentWireSize: "",
      currentDetail: "",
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

  function createDefaultEstate() {
    return {
      depts: {
        HV: [],
        TR: [],
        LV: [],
        SL: [],
      },
      wire: {
        code: "1020050000",
        name: "CABLE,AERIAL,AL 22 kV. 1x50 sq.mm.",
        phases: 3,
        span: 100,
        unitMode: "m",
        catId: "HV_03.1",
      },
    };
  }

  const JOB_DETAIL_KEYS = [
    "jobName",
    "address",
    "reqNo",
    "reqDate",
    "receiptNo",
    "planNo",
    "wbsNo",
    "designer",
    "estimator",
    "reviewer",
    "kva",
    "hvInspectKm",
    "hvTie",
    "meterDept",
    "meterLevel",
    "meterCtSize",
    "meterVoltage",
    "meterMountType",
    "usageType",
    "terrain",
    "soil",
    "trees",
    "carAccess",
    "community",
    "substation",
    "feeder",
    "distanceKm",
    "custOperator",
    "custPoleSize",
    "custPoleQty",
    "custWireType",
    "custWireDist",
    "custTransformer",
    "custTrType",
    "custTrVoltage",
    "engineerName",
    "engineerLicense",
    "engineerExpiry",
    "hotlineKm",
  ];

  function createDefaultMeta() {
    return {
      jobName: "",
      address: "",
      reqNo: "",
      reqDate: "",
      receiptNo: "-",
      planNo: "",
      wbsNo: "",
      designer: "505544",
      estimator: "505544",
      reviewer: "494275",
      kva: "",
      hvInspectKm: "",
      hvTie: "ไม่ทำ",
      meterDept: "มี",
      meterLevel: "",
      meterCtSize: "",
      meterVoltage: "",
      meterMountType: "-",
      usageType: "",
      terrain: "ที่ราบปกติ",
      soil: "ดินธรรมดา",
      trees: "ไม่มี",
      carAccess: "สะดวก",
      community: "ไม่หนาแน่น",
      substation: "",
      feeder: "",
      distanceKm: "",
      custOperator: "ผู้ใช้ไฟดำเนินการ",
      custPoleSize: "",
      custPoleQty: "",
      custWireType: "",
      custWireDist: "",
      custTransformer: "",
      custTrType: "",
      custTrVoltage: "",
      engineerName: "",
      engineerLicense: "",
      engineerExpiry: "",
      hotlineKm: "",
    };
  }

  function normalizeMeta(meta) {
    const merged = { ...createDefaultMeta(), ...(meta && typeof meta === "object" ? meta : {}) };
    if (
      !merged.engineerName &&
      !merged.engineerLicense &&
      !merged.engineerExpiry &&
      typeof merged.engineer === "string" &&
      merged.engineer.trim()
    ) {
      const m = merged.engineer.trim().match(/^(.*?)\s*ใบอนุญาตฯ\s*เลขที่\s*(.*?)\s*หมดอายุ\s*(.*)$/);
      if (m) {
        merged.engineerName = m[1].trim();
        merged.engineerLicense = m[2].trim();
        merged.engineerExpiry = m[3].trim();
      } else {
        merged.engineerName = merged.engineer.trim();
      }
    }
    return merged;
  }

  function formatMeterDetailLine(meta) {
    const hasMount = meta.meterMountType && meta.meterMountType !== "-";
    if (!meta.meterLevel && !meta.meterCtSize && !meta.meterVoltage && !hasMount) {
      return meta.meterMountType === "-" ? "-" : "";
    }
    const parts = ["ติดตั้งมิเตอร์ขนาด 5 แอมป์ 3 เฟส ประกอบซีที."];
    if (meta.meterLevel) parts.push(meta.meterLevel);
    if (meta.meterCtSize) parts.push(`ขนาด ${meta.meterCtSize} แอมป์`);
    if (meta.meterVoltage) parts.push(`แรงดัน ${meta.meterVoltage} โวลท์`);
    if (hasMount) parts.push(meta.meterMountType);
    return parts.join(" ");
  }

  function formatCustTransformerLine(meta) {
    const parts = [];
    if (meta.custTransformer) parts.push(meta.custTransformer.trim());
    if (meta.custTrType) parts.push(`แบบ${meta.custTrType.trim()}`);
    if (meta.custTrVoltage) parts.push(`แรงดัน ${meta.custTrVoltage.trim()} เควี`);
    return parts.join(" ");
  }

  function formatEngineerLine(meta) {
    const parts = [];
    if (meta.engineerName) parts.push(meta.engineerName.trim());
    if (meta.engineerLicense) parts.push(`ใบอนุญาตฯ เลขที่ ${meta.engineerLicense.trim()}`);
    if (meta.engineerExpiry) parts.push(`หมดอายุ ${meta.engineerExpiry.trim()}`);
    return parts.join(" ");
  }

  function createEmptyJob() {
    return {
      id: uid(),
      mode: "pole",
      meta: createDefaultMeta(),
      poles: [createDefaultPole()],
      estate: createDefaultEstate(),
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
  let boqDeptFilter = "ALL";
  let saveToastTimer = null;

  function showSaveToast() {
    const el = $("saveToast");
    if (!el) return;
    el.classList.add("show");
    clearTimeout(saveToastTimer);
    saveToastTimer = setTimeout(() => el.classList.remove("show"), 1600);
  }

  function normalizeUnitLabel(unit) {
    const u = String(unit || "").trim();
    if (u === "เมตร") return "ม.";
    return u;
  }

  function renderJobMetaStatus() {
    const el = $("jobMetaStatus");
    if (!el) return;
    const m = normalizeMeta(state.meta);
    const isCustomerOp = (m.custOperator || "ผู้ใช้ไฟดำเนินการ") !== "PEA ดำเนินการ";
    const checks = [
      ["ที่อยู่", Boolean(m.address && m.address.trim())],
      ["เลขคำร้อง", Boolean(m.reqNo && m.reqNo.trim())],
      ["WBS", Boolean(m.wbsNo && m.wbsNo.trim())],
    ];
    if (isCustomerOp) {
      checks.push([
        "วิศวกร",
        Boolean((m.engineerName && m.engineerName.trim()) || (m.engineer && m.engineer.trim())),
      ]);
    }
    const done = checks.filter((c) => c[1]).map((c) => c[0]);
    const missing = checks.filter((c) => !c[1]).map((c) => c[0]);
    const chips = [];
    if (done.length > 0) {
      chips.push(`<span class="status-chip ok">✓ กรอกแล้ว: ${escapeHtml(done.join(", "))}</span>`);
    }
    if (missing.length > 0) {
      chips.push(`<span class="status-chip warn">ยังไม่กรอก: ${escapeHtml(missing.join(", "))}</span>`);
    }
    el.innerHTML = chips.join("");
  }

  const $ = (id) => document.getElementById(id);

  function init() {
    populateCategorySelects();
    loadCloudConfig();
    loadState();
    bindGlobalEvents();
    renderJobSelector();
    renderAll();
    updateCloudStatusUI();
    if (cloudConfig.fbUrl) {
      pullFromCloud(false);
    }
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
      if (p.currentDetail === undefined) p.currentDetail = "";
      if (!Array.isArray(p.items)) p.items = [];
      return p;
    });
  }

  function normalizeEstate(est) {
    const def = createDefaultEstate();
    if (!est || typeof est !== "object") return def;
    const depts = { HV: [], TR: [], LV: [], SL: [] };
    if (est.depts && typeof est.depts === "object") {
      Object.keys(depts).forEach((k) => {
        if (Array.isArray(est.depts[k])) depts[k] = est.depts[k];
      });
    }
    return {
      depts,
      wire: { ...def.wire, ...(est.wire || {}) },
    };
  }

  function saveState() {
    try {
      const cleanJobs = jobsStore.jobs.map((job) => ({
        id: job.id,
        mode: job.mode === "estate" ? "estate" : "pole",
        meta: normalizeMeta(job.meta),
        poles: (job.poles || []).map((p) => ({
          ...p,
          polePhotoDataUrl:
            p.polePhotoDataUrl && p.polePhotoDataUrl.length > 200000 ? "" : p.polePhotoDataUrl,
        })),
        estate: job.estate || createDefaultEstate(),
        extraItems: job.extraItems || [],
      }));
      localStorage.setItem(
        JOBS_STORAGE_KEY,
        JSON.stringify({ activeJobId: jobsStore.activeJobId, jobs: cleanJobs })
      );
      showSaveToast();
      scheduleCloudPush(cleanJobs);
    } catch (e) {
      console.warn("Save state skipped:", e);
    }
  }

  function loadCloudConfig() {
    try {
      const saved = localStorage.getItem(CLOUD_CONFIG_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.fbUrl === "string") {
          cloudConfig = { fbUrl: parsed.fbUrl, roomId: parsed.roomId || "pea-main" };
        }
      }
      const params = new URLSearchParams(window.location.search);
      const fbParam = params.get("fb");
      const roomParam = params.get("room");
      if (fbParam && fbParam.startsWith("https://")) {
        cloudConfig = {
          fbUrl: fbParam.replace(/\/+$/, ""),
          roomId: (roomParam || "pea-main").replace(/[^a-zA-Z0-9_-]/g, "_"),
        };
        localStorage.setItem(CLOUD_CONFIG_KEY, JSON.stringify(cloudConfig));
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch (e) {
      console.warn("Cloud config load error:", e);
    }
  }

  function cloudEndpoint() {
    if (!cloudConfig.fbUrl) return "";
    const base = cloudConfig.fbUrl.replace(/\/+$/, "");
    const room = encodeURIComponent(cloudConfig.roomId || "pea-main");
    return `${base}/pea_boq/${room}.json`;
  }

  function updateCloudStatusUI(customText) {
    const txtEl = $("cloudStatusText");
    const pullBtn = $("btnCloudPull");
    if (!txtEl) return;
    if (!cloudConfig.fbUrl) {
      txtEl.textContent = "ยังไม่เชื่อมคลาวด์";
      if (pullBtn) pullBtn.classList.add("hidden");
      return;
    }
    if (pullBtn) pullBtn.classList.remove("hidden");
    txtEl.textContent = customText || "🟢 ซิงค์ออนไลน์แล้ว";
  }

  function scheduleCloudPush(cleanJobs) {
    if (!cloudConfig.fbUrl) return;
    updateCloudStatusUI("🟡 กำลังซิงค์...");
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => {
      pushToCloud(cleanJobs);
    }, 1000);
  }

  async function pushToCloud(cleanJobs) {
    const url = cloudEndpoint();
    if (!url) return false;
    try {
      const payload = {
        updatedAt: Date.now(),
        activeJobId: jobsStore.activeJobId,
        jobs: cleanJobs || jobsStore.jobs,
      };
      const res = await fetch(url, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      updateCloudStatusUI("🟢 ซิงค์ล่าสุดแล้ว");
      return true;
    } catch (e) {
      console.warn("Cloud push failed:", e);
      updateCloudStatusUI("🔴 ซิงค์ไม่สำเร็จ");
      return false;
    }
  }

  async function pullFromCloud(showAlertOnSuccess = true) {
    const url = cloudEndpoint();
    if (!url) return;
    updateCloudStatusUI("🟡 กำลังดึงข้อมูล...");
    try {
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (data && Array.isArray(data.jobs) && data.jobs.length > 0) {
        jobsStore.jobs = data.jobs.map((j) => ({
          id: j.id || uid(),
          mode: j.mode === "estate" ? "estate" : "pole",
          meta: normalizeMeta(j.meta),
          poles: normalizePoles(j.poles),
          estate: normalizeEstate(j.estate),
          extraItems: Array.isArray(j.extraItems) ? j.extraItems : [],
        }));
        const found = jobsStore.jobs.find((j) => j.id === data.activeJobId);
        jobsStore.activeJobId = found ? found.id : jobsStore.jobs[0].id;
        state = jobsStore.jobs.find((j) => j.id === jobsStore.activeJobId);
        localStorage.setItem(
          JOBS_STORAGE_KEY,
          JSON.stringify({ activeJobId: jobsStore.activeJobId, jobs: jobsStore.jobs })
        );
        syncActiveJobInputs();
        renderJobSelector();
        renderAll();
        updateCloudStatusUI("🟢 ซิงค์ล่าสุดแล้ว");
        if (showAlertOnSuccess) showCloudMsg("ดึงข้อมูลล่าสุดจากคลาวด์สำเร็จ!", false);
      } else {
        // Cloud is empty -> push current local jobs up
        const ok = await pushToCloud();
        if (ok) {
          updateCloudStatusUI("🟢 ซิงค์ล่าสุดแล้ว");
          if (showAlertOnSuccess) showCloudMsg("เชื่อมต่อสำเร็จ! สร้างฐานข้อมูลบนคลาวด์แล้ว", false);
        } else if (showAlertOnSuccess) {
          showCloudMsg("เชื่อมต่อไม่ได้ กรุณาตรวจสอบ URL หรือ Firebase Rules (ต้องเปิด test mode / read-write)", true);
        }
      }
    } catch (e) {
      console.warn("Cloud pull failed:", e);
      updateCloudStatusUI("🔴 เชื่อมคลาวด์ไม่ได้");
      if (showAlertOnSuccess) showCloudMsg("เชื่อมต่อไม่สำเร็จ: " + e.message, true);
    }
  }

  function showCloudMsg(msg, isError = false) {
    const el = $("cloudModalMsg");
    if (!el) return;
    el.textContent = msg;
    el.classList.remove("hidden", "error");
    if (isError) el.classList.add("error");
  }

  function loadState() {
    try {
      const savedJobs = localStorage.getItem(JOBS_STORAGE_KEY);
      if (savedJobs) {
        const parsed = JSON.parse(savedJobs);
        if (Array.isArray(parsed.jobs) && parsed.jobs.length > 0) {
          jobsStore.jobs = parsed.jobs.map((j) => ({
            id: j.id || uid(),
            mode: j.mode === "estate" ? "estate" : "pole",
            meta: normalizeMeta(j.meta),
            poles: normalizePoles(j.poles),
            estate: normalizeEstate(j.estate),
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
    const jobNameEl = $("jobName");
    if (jobNameEl) jobNameEl.value = state.meta.jobName || "";
    const reqNoEl = $("reqNo");
    if (reqNoEl) reqNoEl.value = state.meta.reqNo || "";
    renderJobMetaStatus();
    renderModeUI();
  }

  function renderModeUI() {
    const mode = state.mode === "estate" ? "estate" : "pole";
    const btnPole = $("btnModePole");
    const btnEstate = $("btnModeEstate");
    const poleWrap = $("poleModeWrap");
    const estateWrap = $("estateModeWrap");
    const titleEl = $("section1Title");
    const pillEl = $("section1Pill");
    if (btnPole) btnPole.classList.toggle("active", mode === "pole");
    if (btnEstate) btnEstate.classList.toggle("active", mode === "estate");
    if (poleWrap) poleWrap.classList.toggle("hidden", mode !== "pole");
    if (estateWrap) estateWrap.classList.toggle("hidden", mode !== "estate");
    if (titleEl) {
      titleEl.textContent =
        mode === "estate"
          ? "1. โครงการ & กรอกจำนวนรวม (โหมดบ้านจัดสรร / ที่ดินแบ่งขาย)"
          : "1. สภาพเสาปัจจุบัน & เปลี่ยนเป็นเสาใหม่ (รายต้น)";
    }
    if (pillEl) {
      pillEl.textContent = mode === "estate" ? "กรอกจำนวนรวม" : "";
      pillEl.classList.toggle("hidden", mode !== "estate");
    }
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

  function updateEngineerSectionVisibility() {
    const sec = $("jdEngineerSection");
    if (!sec) return;
    const opEl = $("jd_custOperator");
    const opVal = opEl ? opEl.value : (state.meta?.custOperator || "ผู้ใช้ไฟดำเนินการ");
    sec.classList.toggle("hidden", opVal === "PEA ดำเนินการ");
  }

  function openJobDetailsModal() {
    const modal = $("jobDetailsModal");
    if (!modal) return;
    const meta = normalizeMeta(state.meta);
    state.meta = meta;
    JOB_DETAIL_KEYS.forEach((k) => {
      const el = $(`jd_${k}`);
      if (el) el.value = meta[k] ?? "";
    });
    updateEngineerSectionVisibility();
    modal.classList.remove("hidden");
  }

  function closeJobDetailsModal() {
    const modal = $("jobDetailsModal");
    if (modal) modal.classList.add("hidden");
  }

  function syncJobDetailsFromModal() {
    state.meta = normalizeMeta(state.meta);
    JOB_DETAIL_KEYS.forEach((k) => {
      const el = $(`jd_${k}`);
      if (el) state.meta[k] = el.value;
    });
    updateEngineerSectionVisibility();
    saveState();
    const jobNameEl = $("jobName");
    if (jobNameEl) jobNameEl.value = state.meta.jobName || "";
    renderJobMetaStatus();
    renderJobSelector();
  }

  function saveJobDetailsFromModal() {
    syncJobDetailsFromModal();
    closeJobDetailsModal();
  }

  function bindGlobalEvents() {
    ["jobName", "reqNo"].forEach((fid) => {
      const el = $(fid);
      if (!el) return;
      el.addEventListener("input", () => {
        state.meta[fid] = el.value;
        saveState();
        renderJobMetaStatus();
        renderJobSelector();
      });
    });

    const btnOpenJD = $("btnOpenJobDetails");
    const btnCloseJD = $("btnCloseJobDetails");
    const btnSaveJD = $("btnSaveJobDetails");
    const jdModal = $("jobDetailsModal");
    if (btnOpenJD) btnOpenJD.addEventListener("click", openJobDetailsModal);
    if (btnCloseJD) btnCloseJD.addEventListener("click", closeJobDetailsModal);
    if (btnSaveJD) btnSaveJD.addEventListener("click", saveJobDetailsFromModal);
    if (jdModal) {
      jdModal.addEventListener("click", (e) => {
        if (e.target === jdModal) closeJobDetailsModal();
      });
      JOB_DETAIL_KEYS.forEach((k) => {
        const inp = $(`jd_${k}`);
        if (!inp) return;
        inp.addEventListener("input", syncJobDetailsFromModal);
        inp.addEventListener("change", syncJobDetailsFromModal);
      });
    }

    const btnNewJob = $("btnNewJob");
    if (btnNewJob) btnNewJob.addEventListener("click", createNewJobAndSwitch);
    const btnNewJobBar = $("btnNewJobBar");
    if (btnNewJobBar) btnNewJobBar.addEventListener("click", createNewJobAndSwitch);
    $("btnDeleteJob").addEventListener("click", deleteCurrentJob);
    $("jobSelector").addEventListener("change", (e) => switchJob(e.target.value));

    const deptFilters = $("boqDeptFilters");
    if (deptFilters) {
      deptFilters.querySelectorAll(".chip[data-group]").forEach((chip) => {
        chip.addEventListener("click", () => {
          boqDeptFilter = chip.dataset.group || "ALL";
          deptFilters.querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
          renderSummary();
        });
      });
    }

    document.addEventListener("focusin", (e) => {
      const target = e.target;
      if (target && target.tagName === "INPUT" && target.type === "number") {
        setTimeout(() => {
          try { target.select(); } catch (_) {}
        }, 0);
      }
    });

    ["btnModePole", "btnModeEstate"].forEach((id) => {
      const btn = $(id);
      if (btn) {
        btn.addEventListener("click", () => {
          state.mode = btn.dataset.mode === "estate" ? "estate" : "pole";
          saveState();
          renderModeUI();
          renderAll();
        });
      }
    });

    const btnCollapseAll = $("btnCollapseAllPoles");
    const btnExpandAll = $("btnExpandAllPoles");
    if (btnCollapseAll) {
      btnCollapseAll.addEventListener("click", () => {
        state.poles.forEach((p) => { p.collapsed = true; });
        saveState();
        renderPoles();
      });
    }
    if (btnExpandAll) {
      btnExpandAll.addEventListener("click", () => {
        state.poles.forEach((p) => { p.collapsed = false; });
        saveState();
        renderPoles();
      });
    }

    $("btnAddPoleCard").addEventListener("click", () => {
      state.poles.forEach((p) => { p.collapsed = true; });
      const newPole = createDefaultPole();
      newPole.collapsed = false;
      state.poles.push(newPole);
      saveState();
      renderJobSelector();
      renderAll();
      const cards = document.querySelectorAll(".pole-card");
      const last = cards[cards.length - 1];
      if (last && last.scrollIntoView) {
        last.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });

    $("btnExportExcel").addEventListener("click", exportToExcel);
    const btnExportBottom = $("btnExportExcelBottom");
    if (btnExportBottom) btnExportBottom.addEventListener("click", exportToExcel);

    $("btnClearAll").addEventListener("click", () => {
      if (!confirm("ต้องการล้างข้อมูลเสาและอุปกรณ์ทั้งหมดในงานนี้หรือไม่?")) return;
      state.poles = [createDefaultPole()];
      state.estate = createDefaultEstate();
      state.extraItems = [];
      saveState();
      renderJobSelector();
      renderAll();
    });

    // Cloud sync runs silently in the background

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
    const unit = normalizeUnitLabel(unitOverride || (s ? "ชุด" : m && m.unit ? m.unit : "ชิ้น"));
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
    let lastAddedCat = catId;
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
          buildItemObject(catId, "1020050000", 0.01, 0, 0, "กรณีงานไม่มีสายแรงสูง", "ม.")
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
      lastAddedCat = targetCat;
      const boltCode = head === "LED_9" ? "1010110203" : "1010110204";
      const label = head === "LED_9" ? "ชุดโคมไฟ LED 20 W บนเสา 9" : "ชุดโคมไฟ LED 20 W บนเสา 12.20";
      upsertIntoList(pole.items, buildItemObject(targetCat, "1070010400", 1, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, "1010180100", 2, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, boltCode, 1, 0, 0, label));
      upsertIntoList(pole.items, buildItemObject(targetCat, "1020320010", 2, 0, 0, label));
    } else if (head && head.startsWith("CUSTOM_TR_")) {
      const idx = Number(head.replace("CUSTOM_TR_", ""));
      const cs = customTrSets[idx];
      const targetCat = catId.startsWith("TR_") ? catId : "TR_02.1";
      lastAddedCat = targetCat;
      if (cs && Array.isArray(cs.items)) {
        cs.items.forEach((sub) => {
          const q = Number(sub.qtyRaw);
          const finalQty = Number.isFinite(q) ? roundQty(q) : 0;
          upsertIntoList(
            pole.items,
            buildItemObject(targetCat, sub.code, finalQty, 0, 0, sub.note || "")
          );
        });
      }
    } else if (head) {
      upsertIntoList(pole.items, buildItemObject(catId, head, 1, 0, 0, "ชุดหัวเสาใหม่"));
    }

    pole.activeCatId = lastAddedCat;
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

  function addBlankPoleItem(poleIdx, catIdOverride) {
    const pole = state.poles[poleIdx];
    if (!pole) return;
    const chosenCat = catIdOverride || pole.activeCatId || "";
    const isValidCat = CATEGORIES.some((c) => c.id === chosenCat);
    if (!isValidCat) {
      const bar = document.querySelector(`.pole-cat-bar[data-pidx="${poleIdx}"]`);
      if (bar) {
        bar.classList.remove("needs-pick");
        void bar.offsetWidth;
        bar.classList.add("needs-pick");
        bar.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      return;
    }
    const newId = uid();
    pole.items.push({
      id: newId,
      catId: chosenCat,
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
    renderModeUI();
    renderPoles();
    renderEstateMode();
    renderSummary();
  }

  function renderEstateMode() {
    const wrap = $("estateModeWrap");
    if (!wrap) return;
    if (!state.estate || !state.estate.depts) state.estate = normalizeEstate(state.estate);
    const est = state.estate;
    if (!est.activeCats || typeof est.activeCats !== "object") est.activeCats = {};
    const wire = est.wire || createDefaultEstate().wire;

    const wireCatOpts = CATEGORIES.map(
      (c) => `<option value="${c.id}" ${c.id === wire.catId ? "selected" : ""}>${c.label}</option>`
    ).join("");
    const totalMeters = roundQty((Number(wire.phases) || 1) * (Number(wire.span) || 0));
    const wirePreviewText =
      wire.unitMode === "km"
        ? `${roundQty(totalMeters / 1000)} กม. (${totalMeters} ม.)`
        : `${totalMeters} ม.`;

    const deptsHtml = ESTATE_DEPTS.map((dept) => {
      const items = est.depts[dept.key] || [];
      const deptCats = CATEGORIES.filter((c) => dept.catIds.includes(c.id));
      const rawActive = est.activeCats[dept.key];
      const activeCatId =
        deptCats.length === 1
          ? deptCats[0].id
          : rawActive === undefined
          ? items.length > 0
            ? "__ALL__"
            : ""
          : rawActive;
      const isSpecificCat = deptCats.some((c) => c.id === activeCatId);
      const activeCatObj = isSpecificCat ? deptCats.find((c) => c.id === activeCatId) : null;

      const countByCat = new Map();
      items.forEach((it) => {
        const cid = deptCats.some((c) => c.id === it.catId) ? it.catId : dept.defaultCat;
        countByCat.set(cid, (countByCat.get(cid) || 0) + 1);
      });

      const catSelectOptsHtml = [
        deptCats.length > 1
          ? `<option value="" ${activeCatId === "" ? "selected" : ""}>-- เลือกหมวดงานก่อนเพิ่มอุปกรณ์ --</option>`
          : "",
        ...deptCats.map((c) => {
          const cnt = countByCat.get(c.id) || 0;
          const suffix = cnt > 0 ? ` (${cnt} รายการ)` : "";
          return `<option value="${c.id}" ${activeCatId === c.id ? "selected" : ""}>${escapeHtml(c.label)}${suffix}</option>`;
        }),
        deptCats.length > 1
          ? `<option value="__ALL__" ${activeCatId === "__ALL__" ? "selected" : ""}>ทั้งหมด (${items.length} รายการ)</option>`
          : "",
      ].join("");

      const usedCatChipsHtml =
        deptCats.length > 1
          ? deptCats
              .filter((c) => (countByCat.get(c.id) || 0) > 0)
              .map((c) => {
                const cnt = countByCat.get(c.id) || 0;
                const isActive = activeCatId === c.id;
                return `<button type="button" class="pole-cat-pill has-items dept-cat-chip ${isActive ? "is-active" : ""}" data-dept="${dept.key}" data-catid="${c.id}">
                  <span>${escapeHtml(c.label)}</span>
                  <span class="pole-cat-count">${cnt}</span>
                </button>`;
              })
              .join("")
          : "";

      const quickBtns = dept.quickPicks
        .map(
          (qp) =>
            `<button type="button" class="quick-pick-btn" data-dept="${dept.key}" data-code="${escapeAttr(qp.code)}">${escapeHtml(qp.label)}</button>`
        )
        .join("");

      const renderDeptRow = (it, displayIdx) => {
        const isSet = it.type === "set" && it.code && setMap.has(it.code);
        const isExpanded = isSet && expandedSetIds.has(it.id);
        const expandBtn = isSet
          ? `<button type="button" class="btn btn-ghost btn-sm btn-toggle-dept-set" data-id="${it.id}">${isExpanded ? "ซ่อน" : "ดูชุดSET"}</button>`
          : "";
        const setInfo = isExpanded ? setMap.get(it.code) : null;
        const detailRow =
          setInfo && setInfo.items && setInfo.items.length > 0
            ? `<tr class="set-detail-row"><td colspan="9" style="background:#f8fafc;padding:8px 16px;"><div style="font-size:12px;color:#334155;"><strong>ไส้ในชุด SET ${escapeHtml(it.code)} (${setInfo.items.length} รายการ):</strong><div style="margin-top:4px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:4px 14px;">${setInfo.items.map((sub) => `<div>• <code>${escapeHtml(sub.code)}</code> ${escapeHtml(sub.name)} — <strong>${roundQty(sub.qty * (Number(it.qtyNew) || 1))}</strong> ${escapeHtml(sub.unit)}</div>`).join("")}</div></div></td></tr>`
            : "";
        return `
          <tr>
            <td class="m-hide-mobile">${displayIdx}</td>
            <td class="m-full col-item-name" data-label="ที่ ${displayIdx} · รหัส ${escapeHtml(it.code || "-")} (${escapeHtml(it.unit)})">
              <div class="autocomplete-wrap">
                <input type="text" class="inline-input ac-input" data-scope="dept" data-dept="${dept.key}" data-id="${it.id}" placeholder="พิมพ์ค้นหาอุปกรณ์/ชุดSET เช่น SP, เทโคน, สายไฟ..." value="${escapeAttr(it.name)}" />
              </div>
            </td>
            <td class="m-hide-mobile"><code>${escapeHtml(it.code || "-")}</code></td>
            <td class="m-hide-mobile">${escapeHtml(it.unit)}</td>
            <td class="num" data-label="ติดตั้งใหม่"><input type="number" step="any" class="inline-input inline-num dept-item-field" data-dept="${dept.key}" data-id="${it.id}" data-field="qtyNew" value="${it.qtyNew}" /></td>
            <td class="num" data-label="รื้อถอน"><input type="number" step="any" class="inline-input inline-num dept-item-field" data-dept="${dept.key}" data-id="${it.id}" data-field="qtyRemove" value="${it.qtyRemove}" /></td>
            <td class="num" data-label="นำกลับมาใช้"><input type="number" step="any" class="inline-input inline-num dept-item-field" data-dept="${dept.key}" data-id="${it.id}" data-field="qtyReuse" value="${it.qtyReuse}" /></td>
            <td class="m-full" data-label="หมายเหตุ"><input type="text" class="inline-input dept-item-field" data-dept="${dept.key}" data-id="${it.id}" data-field="note" value="${escapeAttr(it.note || "")}" /></td>
            <td class="m-actions">
              ${expandBtn}
              <button type="button" class="btn btn-danger btn-sm btn-del-dept-item" data-dept="${dept.key}" data-id="${it.id}">ลบ</button>
            </td>
          </tr>
          ${detailRow}
        `;
      };

      const filteredItems = isSpecificCat
        ? items.filter((it) => {
            const cid = deptCats.some((c) => c.id === it.catId) ? it.catId : dept.defaultCat;
            return cid === activeCatId;
          })
        : items;

      let rowsHtml = "";
      if (!isSpecificCat && activeCatId !== "__ALL__") {
        rowsHtml = `<tr><td colspan="9" class="pole-cat-empty-prompt">กรุณาเลือก <strong>หมวดงาน</strong> ด้านบนก่อน เพื่อป้องกันการลงหมวดผิด แล้วค่อยกดปุ่มลัดหรือ <strong>"+ เพิ่มอุปกรณ์"</strong></td></tr>`;
      } else if (activeCatId === "__ALL__") {
        if (items.length === 0) {
          rowsHtml = `<tr><td colspan="9" style="text-align:center;color:#64748b;padding:12px;">ยังไม่มีอุปกรณ์ใน${escapeHtml(dept.title)} — เลือก <strong>หมวดงาน</strong> ด้านบนก่อนเพิ่มรายการ</td></tr>`;
        } else {
          rowsHtml = deptCats
            .map((c) => {
              const catItems = items.filter((it) => {
                const cid = deptCats.some((x) => x.id === it.catId) ? it.catId : dept.defaultCat;
                return cid === c.id;
              });
              if (catItems.length === 0) return "";
              return (
                `<tr class="pole-cat-group-row">
                  <td colspan="9">
                    <div class="pole-cat-group-head">
                      <span>${escapeHtml(c.label)} (${catItems.length} รายการ)</span>
                      <button type="button" class="btn btn-ghost btn-sm btn-jump-dept-cat" data-dept="${dept.key}" data-catid="${c.id}">เลือกหมวดนี้</button>
                    </div>
                  </td>
                </tr>` + catItems.map((it, idx) => renderDeptRow(it, idx + 1)).join("")
              );
            })
            .join("");
        }
      } else if (filteredItems.length === 0) {
        rowsHtml = `<tr><td colspan="9" style="text-align:center;color:#64748b;padding:12px;">ยังไม่มีอุปกรณ์ในหมวด <strong>${escapeHtml(activeCatObj.label)}</strong> — กดปุ่มเพิ่มด่วนด้านบน หรือกด <strong>"+ เพิ่มอุปกรณ์ (${escapeHtml(activeCatObj.label)})"</strong></td></tr>`;
      } else {
        rowsHtml = filteredItems.map((it, idx) => renderDeptRow(it, idx + 1)).join("");
      }

      return `
        <div class="estate-group" data-dept-box="${dept.key}">
          <div class="estate-group-head">
            <h3>${escapeHtml(dept.title)}</h3>
            <span class="pill pill-purple">${items.length} รายการ</span>
          </div>
          <div class="pole-cat-bar" data-dept="${dept.key}">
            <div class="pole-cat-select-row">
              <label class="pole-cat-bar-label" for="deptCatSel_${dept.key}">1. เลือกหมวดงาน:</label>
              <select id="deptCatSel_${dept.key}" class="pole-cat-select dept-cat-select" data-dept="${dept.key}">
                ${catSelectOptsHtml}
              </select>
              ${usedCatChipsHtml ? `<div class="pole-cat-used-chips">${usedCatChipsHtml}</div>` : ""}
            </div>
          </div>
          <div class="quick-picks-bar">
            <div class="quick-mult-wrap">
              <label>จำนวน:</label>
              <input type="number" min="1" step="1" value="1" class="quick-mult-input" data-dept="${dept.key}" title="จำนวนที่ต้องการเพิ่มเมื่อกดปุ่มลัด" />
            </div>
            ${
              dept.key === "HV"
                ? `<div class="quick-mult-wrap">
                     <label>Line Post (ต่อชุด BA):</label>
                     <input type="number" min="0" step="1" value="0" class="quick-mult-input quick-lp-input" data-dept="HV" title="จำนวนลูกถ้วย Line Post (1030010002) ต่อ 1 ชุด BA" />
                   </div>`
                : ""
            }
            ${quickBtns}
          </div>
          <div class="pole-items-box" style="border:none;border-radius:0;">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th style="width:42px;">ที่</th>
                    <th class="col-item-name">รายการอุปกรณ์</th>
                    <th style="width:110px;">รหัสพัสดุ</th>
                    <th style="width:65px;">หน่วย</th>
                    <th style="width:76px;" class="num">ติดตั้ง</th>
                    <th style="width:76px;" class="num">รื้อถอน</th>
                    <th style="width:78px;" class="num" title="นำกลับมาใช้">นำกลับฯ</th>
                    <th style="width:160px;">หมายเหตุ</th>
                    <th style="width:120px;">จัดการ</th>
                  </tr>
                </thead>
                <tbody>${rowsHtml}</tbody>
              </table>
            </div>
            <div class="pole-items-footer">
              ${
                isSpecificCat
                  ? `<button type="button" class="btn btn-primary btn-sm btn-add-dept-item" data-dept="${dept.key}" data-catid="${activeCatObj.id}">
                       + เพิ่มอุปกรณ์ (${escapeHtml(activeCatObj.label)})
                     </button>`
                  : `<button type="button" class="btn btn-ghost btn-sm btn-add-dept-item is-locked" data-dept="${dept.key}" data-catid="">
                       + เพิ่มอุปกรณ์ (กรุณาเลือกหมวดงานด้านบนก่อน)
                     </button>`
              }
              ${
                isSpecificCat && filteredItems.length > 0
                  ? `<button type="button" class="btn btn-danger btn-sm btn-clear-dept-cat-items" data-dept="${dept.key}" data-catid="${activeCatObj.id}">🗑️ ลบในหมวด ${escapeHtml(activeCatObj.label)} (${filteredItems.length})</button>`
                  : ""
              }
              ${
                !isSpecificCat && items.length > 0
                  ? `<button type="button" class="btn btn-danger btn-sm btn-clear-dept-items" data-dept="${dept.key}">🗑️ ลบทั้งหมดในแผนกนี้</button>`
                  : ""
              }
            </div>
          </div>
        </div>
      `;
    }).join("");

    wrap.innerHTML = `
      <div class="estate-sections">
        <div class="estate-group">
          <div class="estate-group-head">
            <h3>สายไฟโครงการ</h3>
          </div>
          <div style="padding:12px;">
            <div class="wire-grid">
              <div class="form-group span-2">
                <label>ค้นหาชนิด/ขนาดสายไฟ</label>
                <div class="autocomplete-wrap">
                  <input type="text" id="estWireSearchInput" class="ac-input" data-scope="estate-wire" placeholder="พิมพ์ค้นหาสายไฟ เช่น SAC, ACSR, ABCN, THW, 50, 185..." value="${escapeAttr(wire.name || "")}" />
                </div>
              </div>
              <div class="form-group">
                <label>จำนวนเส้น / เฟส</label>
                <select id="estWirePhases">
                  <option value="3" ${Number(wire.phases) === 3 ? "selected" : ""}>3 เฟส (3 เส้น)</option>
                  <option value="1" ${Number(wire.phases) === 1 ? "selected" : ""}>1 เส้น (เดี่ยว)</option>
                  <option value="2" ${Number(wire.phases) === 2 ? "selected" : ""}>1 เฟส (2 เส้น)</option>
                  <option value="4" ${Number(wire.phases) === 4 ? "selected" : ""}>3 เฟส 4 สาย (4 เส้น)</option>
                </select>
              </div>
              <div class="form-group">
                <label>ระยะทางรวม (เมตร)</label>
                <input type="number" id="estWireSpan" min="0" step="any" value="${wire.span ?? 100}" />
              </div>
              <div class="form-group">
                <label>หน่วย</label>
                <select id="estWireUnit">
                  <option value="m" ${wire.unitMode !== "km" ? "selected" : ""}>เมตร</option>
                  <option value="km" ${wire.unitMode === "km" ? "selected" : ""}>กม.</option>
                </select>
              </div>
              <div class="form-group">
                <label>ลงแผนก / หมวดงาน</label>
                <select id="estWireCat">${wireCatOpts}</select>
              </div>
              <div class="form-group span-2">
                <label>ปริมาณสุทธิ (จำนวนเส้น × ระยะทาง)</label>
                <div id="estWirePreview" class="calc-preview">${wirePreviewText}</div>
              </div>
            </div>
            <div class="action-row">
              <button type="button" id="btnEstAddWire" class="btn btn-primary">+ เพิ่มสายไฟลงแผนกที่เลือก</button>
            </div>
          </div>
        </div>

        ${deptsHtml}
      </div>
    `;

    // Bind department category selector
    wrap.querySelectorAll(".dept-cat-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        est.activeCats[sel.dataset.dept] = sel.value || "";
        saveState();
        renderEstateMode();
      });
    });

    wrap.querySelectorAll(".dept-cat-chip, .btn-jump-dept-cat").forEach((btn) => {
      btn.addEventListener("click", () => {
        est.activeCats[btn.dataset.dept] = btn.dataset.catid || "";
        saveState();
        renderEstateMode();
      });
    });

    const getDeptActiveCatOrWarn = (deptKey) => {
      const dept = ESTATE_DEPTS.find((d) => d.key === deptKey);
      if (!dept) return "";
      const deptCats = CATEGORIES.filter((c) => dept.catIds.includes(c.id));
      if (deptCats.length === 1) return deptCats[0].id;
      const chosen = est.activeCats[deptKey] || "";
      if (deptCats.some((c) => c.id === chosen)) return chosen;
      const bar = wrap.querySelector(`.pole-cat-bar[data-dept="${deptKey}"]`);
      if (bar) {
        bar.classList.remove("needs-pick");
        void bar.offsetWidth;
        bar.classList.add("needs-pick");
        bar.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
      return "";
    };

    // Bind quick-pick buttons per department
    wrap.querySelectorAll(".quick-pick-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deptKey = btn.dataset.dept;
        const code = btn.dataset.code;
        const dept = ESTATE_DEPTS.find((d) => d.key === deptKey);
        if (!dept) return;
        const catId = getDeptActiveCatOrWarn(deptKey);
        if (!catId) return;
        const multInput = wrap.querySelector(`.quick-mult-input[data-dept="${deptKey}"]`);
        const mult = Math.max(1, Number(multInput?.value) || 1);
        const list = est.depts[deptKey];
        if (code === "BA_12" || code === "BA_14" || code === "BA_AL_12" || code === "BA_AL_14") {
          const lpInput = wrap.querySelector(`.quick-lp-input[data-dept="HV"]`);
          const lpPerSet = Math.max(0, Number(lpInput?.value) || 0);
          const isAlley = code === "BA_AL_12" || code === "BA_AL_14";
          const is1430 = code === "BA_14" || code === "BA_AL_14";
          const setCode = isAlley ? "20235" : "20214";
          const setNote = is1430
            ? isAlley
              ? "เปลี่ยน 1010110207 เป็น 1010110209 และ 1010130001 เป็น 1010130003"
              : "เปลี่ยน 1010110203 เป็น 1010110204 และ 1010130002 เป็น 1010130003"
            : isAlley
            ? "ชุด BA AL (12.20 ม.)"
            : "ชุด BA (12.20 ม.)";
          upsertIntoList(list, buildItemObject(catId, setCode, mult, 0, 0, setNote));
          upsertIntoList(
            list,
            buildItemObject(catId, "1030010002", lpPerSet * mult, 0, 0, "ใส่จำนวนตามหน้างาน")
          );
          upsertIntoList(list, buildItemObject(catId, "1010100000", mult, 0, 0, "ลวดผูกสาย"));
          upsertIntoList(
            list,
            buildItemObject(
              catId,
              "1010180201",
              (lpPerSet + 2) * mult,
              0,
              0,
              `ตามจำนวน 1030010002 (${lpPerSet * mult}) + อีก 2 ในชุด SET ${setCode}`
            )
          );
          if (!isAlley) {
            upsertIntoList(list, buildItemObject(catId, "1010210304", -1 * mult, 0, 0, "หักออกจากชุด SET 20214"));
          }
        } else if (code === "LED_9" || code === "LED_12") {
          const boltCode = code === "LED_9" ? "1010110203" : "1010110204";
          const note = code === "LED_9" ? "ชุดโคมไฟ LED 20 W บนเสา 9" : "ชุดโคมไฟ LED 20 W บนเสา 12.20";
          upsertIntoList(list, buildItemObject(catId, "1070010400", mult, 0, 0, note));
          upsertIntoList(list, buildItemObject(catId, "1010180100", 2 * mult, 0, 0, note));
          upsertIntoList(list, buildItemObject(catId, boltCode, mult, 0, 0, note));
          upsertIntoList(list, buildItemObject(catId, "1020320010", 2 * mult, 0, 0, note));
        } else if (code.startsWith("CUSTOM_TR_")) {
          const idx = Number(code.replace("CUSTOM_TR_", ""));
          const cs = customTrSets[idx];
          if (cs && Array.isArray(cs.items)) {
            cs.items.forEach((sub) => {
              const q = Number(sub.qtyRaw);
              const finalQty = Number.isFinite(q) ? roundQty(q * mult) : 0;
              upsertIntoList(
                list,
                buildItemObject(catId, sub.code, finalQty, 0, 0, sub.note || "")
              );
            });
          }
        } else {
          upsertIntoList(list, buildItemObject(catId, code, mult, 0, 0, ""));
        }
        saveState();
        renderEstateMode();
        renderSummary();
      });
    });

    // Bind add blank row / clear per department
    wrap.querySelectorAll(".btn-add-dept-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deptKey = btn.dataset.dept;
        const dept = ESTATE_DEPTS.find((d) => d.key === deptKey);
        if (!dept) return;
        const catId = btn.dataset.catid || getDeptActiveCatOrWarn(deptKey);
        if (!catId) return;
        const newId = uid();
        est.depts[deptKey].push({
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
        renderEstateMode();
        renderSummary();
        const inp = wrap.querySelector(`.ac-input[data-dept="${deptKey}"][data-id="${newId}"]`);
        if (inp) inp.focus();
      });
    });

    wrap.querySelectorAll(".btn-clear-dept-cat-items").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deptKey = btn.dataset.dept;
        const catId = btn.dataset.catid;
        const dept = ESTATE_DEPTS.find((d) => d.key === deptKey);
        if (!dept || !catId) return;
        const deptCats = CATEGORIES.filter((c) => dept.catIds.includes(c.id));
        est.depts[deptKey] = (est.depts[deptKey] || []).filter((x) => {
          const cid = deptCats.some((c) => c.id === x.catId) ? x.catId : dept.defaultCat;
          return cid !== catId;
        });
        saveState();
        renderEstateMode();
        renderSummary();
      });
    });

    wrap.querySelectorAll(".btn-clear-dept-items").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deptKey = btn.dataset.dept;
        est.depts[deptKey] = [];
        saveState();
        renderEstateMode();
        renderSummary();
      });
    });

    wrap.querySelectorAll(".dept-item-field").forEach((inp) => {
      inp.addEventListener("change", () => {
        const list = est.depts[inp.dataset.dept];
        const item = list && list.find((x) => x.id === inp.dataset.id);
        if (!item) return;
        const f = inp.dataset.field;
        item[f] = f === "note" || f === "catId" ? inp.value : roundQty(inp.value);
        saveState();
        renderSummary();
      });
    });

    wrap.querySelectorAll(".btn-del-dept-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const deptKey = btn.dataset.dept;
        est.depts[deptKey] = (est.depts[deptKey] || []).filter((x) => x.id !== btn.dataset.id);
        saveState();
        renderEstateMode();
        renderSummary();
      });
    });

    wrap.querySelectorAll(".btn-toggle-dept-set").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        if (expandedSetIds.has(id)) expandedSetIds.delete(id);
        else expandedSetIds.add(id);
        renderEstateMode();
      });
    });

    // Bind Estate wire calculator (no slack %)
    const syncWireFromDom = () => {
      est.wire = {
        ...est.wire,
        phases: Number($("estWirePhases").value) || 1,
        span: Number($("estWireSpan").value) || 0,
        unitMode: $("estWireUnit").value,
        catId: $("estWireCat").value,
      };
      const tm = roundQty(est.wire.phases * est.wire.span);
      $("estWirePreview").textContent =
        est.wire.unitMode === "km"
          ? `${roundQty(tm / 1000)} กม. (${tm} ม.)`
          : `${tm} ม. (${roundQty(tm / 1000)} กม.)`;
      saveState();
    };
    ["estWirePhases", "estWireSpan", "estWireUnit", "estWireCat"].forEach((id) => {
      $(id).addEventListener("input", syncWireFromDom);
      $(id).addEventListener("change", syncWireFromDom);
    });
    $("btnEstAddWire").addEventListener("click", () => {
      syncWireFromDom();
      if (!est.wire.code) {
        alert("กรุณาเลือกชนิดสายไฟจากช่องค้นหาก่อนครับ");
        return;
      }
      const tm = est.wire.phases * est.wire.span;
      const qty = est.wire.unitMode === "km" ? roundQty(tm / 1000) : roundQty(tm);
      const unitLabel = est.wire.unitMode === "km" ? "กม." : "ม.";
      const note = `สายไฟโครงการ (${est.wire.phases} เส้น x ${est.wire.span} ม.)`;
      const deptKey = est.wire.catId.split("_")[0]; // HV, TR, LV, SL
      const targetList = est.depts[deptKey] || est.depts.HV;
      upsertIntoList(targetList, buildItemObject(est.wire.catId, est.wire.code, qty, 0, 0, note, unitLabel));
      saveState();
      renderEstateMode();
      renderSummary();
    });

    bindAutocompleteInputs(wrap);
  }

  function renderPoles() {
    const container = $("polesContainer");
    container.innerHTML = state.poles
      .map((pole, pIdx) => {
        const catOptions = CATEGORIES.map(
          (c) => `<option value="${c.id}" ${c.id === pole.catId ? "selected" : ""}>${c.label}</option>`
        ).join("");

        const sizeObj = NEW_POLE_SIZES.find((x) => x[0] === pole.newPoleSize);
        const headObj = NEW_POLE_HEADS.find((x) => x[0] === pole.newPoleHead);
        const summaryParts = [];
        if (pole.newPoleSize && sizeObj) summaryParts.push(sizeObj[1].replace(/\s*\(.*?\)/, ""));
        if (pole.newPoleHead && headObj) summaryParts.push(headObj[1]);
        if (Number(pole.meterCount) > 0) summaryParts.push(`มิเตอร์ ${pole.meterCount}`);
        const catCounts = new Map();
        (pole.items || []).forEach((it) => {
          if (!it.code) return;
          catCounts.set(it.catId, (catCounts.get(it.catId) || 0) + 1);
        });
        if (catCounts.size > 0) {
          summaryParts.push(
            Array.from(catCounts.entries())
              .map(([cid, cnt]) => `${cid.replace(/^[A-Z]+_/, "")}:${cnt}`)
              .join(" · ")
          );
        }
        const summaryText = summaryParts.length > 0 ? summaryParts.join(" · ") : "";
        const isCollapsed = Boolean(pole.collapsed);

        return `
          <div class="pole-card ${isCollapsed ? "is-collapsed" : ""}" data-pole-idx="${pIdx}">
            <div class="pole-card-head" data-pidx="${pIdx}">
              <div class="pole-card-title">
                <span class="pole-chevron" aria-hidden="true">▾</span>
                <span>เสาต้นที่ ${pIdx + 1}</span>
              </div>
              <div class="boq-head-actions">
                <button type="button" class="btn btn-ghost btn-sm btn-toggle-pole" data-pidx="${pIdx}">
                  ${isCollapsed ? "แสดงข้อมูล" : "ซ่อน"}
                </button>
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
                <div class="sub-panel ${pole.isNewPoleOnly ? "is-new-pole-only" : ""}">
                  <div class="panel-title-row">
                    <h4 class="panel-title">สภาพเสาปัจจุบัน (ต้นที่ ${pIdx + 1})</h4>
                    <label class="new-pole-only-toggle">
                      <input type="checkbox" class="pole-check-rerender" data-pidx="${pIdx}" data-field="isNewPoleOnly" ${pole.isNewPoleOnly ? "checked" : ""} />
                      <span>เสาใหม่ / ไม่มีของเดิม</span>
                    </label>
                  </div>
                  ${
                    pole.isNewPoleOnly
                      ? `<div class="new-pole-only-note">จุดปักเสาใหม่ — ไม่มีอุปกรณ์เดิมบนต้นนี้</div>`
                      : `
                  <div class="form-grid">
                    <div class="form-group span-2">
                      <label>ขนาดเสาเดิม</label>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentPoleSize">
                        ${renderOptions(CURRENT_POLE_SIZES, pole.currentPoleSize || "")}
                      </select>
                    </div>
                    <div class="form-group">
                      <div class="cp-label-bar">
                        <label>หัวเสาแรงสูง</label>
                        ${
                          pole.showConfigHV2 || pole.currentConfig2
                            ? `<button type="button" class="cp-mini-btn btn-toggle-cfg2" data-pidx="${pIdx}" data-target="HV" data-action="hide" title="ซ่อนชุดที่ 2">× ซ่อนชุด 2</button>`
                            : `<button type="button" class="cp-mini-btn btn-toggle-cfg2" data-pidx="${pIdx}" data-target="HV" data-action="show">+ ชุด 2</button>`
                        }
                      </div>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentConfig">
                        ${renderOptions(CURRENT_CONFIGS, pole.currentConfig)}
                      </select>
                      ${
                        pole.showConfigHV2 || pole.currentConfig2
                          ? `<select class="pole-field cp-cfg2-select" data-pidx="${pIdx}" data-field="currentConfig2" aria-label="หัวเสาแรงสูง ชุดที่ 2">
                               ${renderOptions(CURRENT_CONFIGS, pole.currentConfig2 || "")}
                             </select>`
                          : ""
                      }
                    </div>
                    <div class="form-group">
                      <div class="cp-label-bar">
                        <label>หัวเสาแรงต่ำ</label>
                        ${
                          pole.showConfigLV2 || pole.currentConfigLV2
                            ? `<button type="button" class="cp-mini-btn btn-toggle-cfg2" data-pidx="${pIdx}" data-target="LV" data-action="hide" title="ซ่อนชุดที่ 2">× ซ่อนชุด 2</button>`
                            : `<button type="button" class="cp-mini-btn btn-toggle-cfg2" data-pidx="${pIdx}" data-target="LV" data-action="show">+ ชุด 2</button>`
                        }
                      </div>
                      <select class="pole-field" data-pidx="${pIdx}" data-field="currentConfigLV">
                        ${renderOptions(CURRENT_LV_CONFIGS, pole.currentConfigLV || "")}
                      </select>
                      ${
                        pole.showConfigLV2 || pole.currentConfigLV2
                          ? `<select class="pole-field cp-cfg2-select" data-pidx="${pIdx}" data-field="currentConfigLV2" aria-label="หัวเสาแรงต่ำ ชุดที่ 2">
                               ${renderOptions(CURRENT_LV_CONFIGS, pole.currentConfigLV2 || "")}
                             </select>`
                          : ""
                      }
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
                    <div class="form-group">
                      <label>ตัวยึดสายแรงต่ำ</label>
                      <div class="streetlight-toggle">
                        <label class="sl-radio ${pole.lvWireClamp === "CNDE" ? "is-active" : ""}">
                          <input type="checkbox" class="pole-clamp-check" data-pidx="${pIdx}" value="CNDE" ${pole.lvWireClamp === "CNDE" ? "checked" : ""} />
                          <span>CNDE</span>
                        </label>
                        <label class="sl-radio ${pole.lvWireClamp === "PFDE" ? "is-active" : ""}">
                          <input type="checkbox" class="pole-clamp-check" data-pidx="${pIdx}" value="PFDE" ${pole.lvWireClamp === "PFDE" ? "checked" : ""} />
                          <span>PFDE</span>
                        </label>
                      </div>
                    </div>
                    <div class="form-group">
                      <label>โคมไฟถนน</label>
                      <div class="streetlight-toggle">
                        <label class="sl-radio ${!pole.hasStreetLight ? "is-active" : ""}">
                          <input type="radio" class="pole-sl-radio" name="sl_${pIdx}" data-pidx="${pIdx}" value="" ${!pole.hasStreetLight ? "checked" : ""} />
                          <span>ไม่มี</span>
                        </label>
                        <label class="sl-radio ${pole.hasStreetLight && pole.streetLightType === "Fluorescent" ? "is-active" : ""}">
                          <input type="radio" class="pole-sl-radio" name="sl_${pIdx}" data-pidx="${pIdx}" value="Fluorescent" ${pole.hasStreetLight && pole.streetLightType === "Fluorescent" ? "checked" : ""} />
                          <span>Fluorescent</span>
                        </label>
                        <label class="sl-radio ${pole.hasStreetLight && (pole.streetLightType === "LED" || !pole.streetLightType) ? "is-active" : ""}">
                          <input type="radio" class="pole-sl-radio" name="sl_${pIdx}" data-pidx="${pIdx}" value="LED" ${pole.hasStreetLight && (pole.streetLightType === "LED" || !pole.streetLightType) ? "checked" : ""} />
                          <span>LED</span>
                        </label>
                      </div>
                    </div>
                    <div class="form-group span-2">
                      <label>มิเตอร์ที่ติดตั้งอยู่ (เครื่อง)</label>
                      <div class="meter-split-row">
                        <div class="meter-split-item">
                          <span>1 เฟส</span>
                          <input type="number" min="0" class="pole-field meter-mini-num" data-pidx="${pIdx}" data-field="meter1P" value="${pole.meter1P ?? (pole.meterCount || 0)}" />
                        </div>
                        <div class="meter-split-item">
                          <span>3 เฟส</span>
                          <input type="number" min="0" class="pole-field meter-mini-num" data-pidx="${pIdx}" data-field="meter3P" value="${pole.meter3P ?? 0}" />
                        </div>
                        <div class="meter-split-item">
                          <span>ขนาด</span>
                          <select class="pole-field meter-size-select" data-pidx="${pIdx}" data-field="meterSize">
                            ${renderOptions(METER_SIZE_OPTIONS, pole.meterSize || "")}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>`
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
                        <input type="checkbox" class="pole-check" data-pidx="${pIdx}" data-field="includeWire50" ${pole.includeWire50 ? "checked" : ""} />
                        <span>รวมสาย 50 (<code>1020050000</code> 0.01 ม.)</span>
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

              <!-- ตารางอุปกรณ์บนเสาต้นนี้ (เลือกหมวดงานก่อน แล้วค่อยเพิ่มพัสดุย่อย) -->
              ${(() => {
                const rawActiveCat = pole.activeCatId;
                const activeCatId =
                  rawActiveCat === undefined
                    ? pole.items.length > 0
                      ? "__ALL__"
                      : ""
                    : rawActiveCat;
                const isSpecificCat = CATEGORIES.some((c) => c.id === activeCatId);
                const activeCatObj = isSpecificCat ? CATEGORIES.find((c) => c.id === activeCatId) : null;
                const itemCountByCat = new Map();
                pole.items.forEach((it) => {
                  const cid = it.catId || "HV_03.1";
                  itemCountByCat.set(cid, (itemCountByCat.get(cid) || 0) + 1);
                });

                const catSelectOptsHtml = [
                  `<option value="" ${activeCatId === "" ? "selected" : ""}>-- เลือกหมวดงานก่อนเพิ่มอุปกรณ์ --</option>`,
                  ...CATEGORIES.map((c) => {
                    const cnt = itemCountByCat.get(c.id) || 0;
                    const suffix = cnt > 0 ? ` (${cnt} รายการ)` : "";
                    return `<option value="${c.id}" ${activeCatId === c.id ? "selected" : ""}>${escapeHtml(c.label)}${suffix}</option>`;
                  }),
                  `<option value="__ALL__" ${activeCatId === "__ALL__" ? "selected" : ""}>ทั้งหมด (${pole.items.length} รายการ)</option>`,
                ].join("");

                const usedCatChipsHtml = CATEGORIES.filter((c) => (itemCountByCat.get(c.id) || 0) > 0)
                  .map((c) => {
                    const cnt = itemCountByCat.get(c.id) || 0;
                    const isActive = activeCatId === c.id;
                    return `<button type="button" class="pole-cat-pill has-items ${isActive ? "is-active" : ""}" data-pidx="${pIdx}" data-catid="${c.id}">
                      <span>${escapeHtml(c.label)}</span>
                      <span class="pole-cat-count">${cnt}</span>
                    </button>`;
                  })
                  .join("");

                const renderPoleItemRow = (it, displayIdx) => {
                  const isSet = it.type === "set" && it.code && setMap.has(it.code);
                  const isExpanded = isSet && expandedSetIds.has(it.id);
                  const expandBtn = isSet
                    ? `<button type="button" class="btn btn-ghost btn-sm btn-toggle-set" data-id="${it.id}">${isExpanded ? "ซ่อน" : "ดูชุดSET"}</button>`
                    : "";
                  const setInfo = isExpanded ? setMap.get(it.code) : null;
                  const detailRow =
                    setInfo && setInfo.items && setInfo.items.length > 0
                      ? `<tr class="set-detail-row">
                           <td colspan="9" style="background:#f8fafc;padding:8px 16px;">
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
                  const isMissingCode = !it.code && Boolean(String(it.name || "").trim());
                  return `
                    <tr class="${isMissingCode ? "row-missing-code" : ""}">
                      <td class="m-hide-mobile">${displayIdx}</td>
                      <td class="m-full col-item-name" data-label="ที่ ${displayIdx} · รหัส ${escapeHtml(it.code || "-")} (${escapeHtml(it.unit)})">
                        <div class="autocomplete-wrap">
                          <input type="text" class="inline-input ac-input" data-scope="pole" data-pidx="${pIdx}" data-id="${it.id}" placeholder="พิมพ์ค้นหา เช่น เสา, เทโคน, BA, รื้อ..." value="${escapeAttr(it.name)}" />
                        </div>
                        ${isMissingCode ? `<span class="missing-code-badge">⚠ ยังไม่เลือกรหัสพัสดุ</span>` : ""}
                      </td>
                      <td class="m-hide-mobile" data-label="รหัสพัสดุ"><code>${escapeHtml(it.code || "-")}</code></td>
                      <td class="m-hide-mobile" data-label="หน่วย">${escapeHtml(it.unit)}</td>
                      <td class="num" data-label="ติดตั้งใหม่"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyNew" value="${it.qtyNew}" /></td>
                      <td class="num" data-label="รื้อถอน"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyRemove" value="${it.qtyRemove}" /></td>
                      <td class="num" data-label="นำกลับมาใช้"><input type="number" step="any" class="inline-input inline-num pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="qtyReuse" value="${it.qtyReuse}" /></td>
                      <td class="m-full" data-label="หมายเหตุ"><input type="text" class="inline-input pole-item-field" data-pidx="${pIdx}" data-id="${it.id}" data-field="note" value="${escapeAttr(it.note || "")}" /></td>
                      <td class="m-actions">
                        ${expandBtn}
                        <button type="button" class="btn btn-danger btn-sm btn-del-pole-item" data-pidx="${pIdx}" data-id="${it.id}">ลบ</button>
                      </td>
                    </tr>
                    ${detailRow}
                  `;
                };

                let tableBodyHtml = "";
                const filteredItems = isSpecificCat
                  ? pole.items.filter((it) => (it.catId || "HV_03.1") === activeCatId)
                  : pole.items;

                if (!isSpecificCat && activeCatId !== "__ALL__") {
                  tableBodyHtml = `<tr><td colspan="9" class="pole-cat-empty-prompt">กรุณาเลือก <strong>หมวดงาน</strong> ด้านบนก่อน เพื่อป้องกันการลงหมวดผิด แล้วค่อยกด <strong>"+ เพิ่มอุปกรณ์"</strong></td></tr>`;
                } else if (activeCatId === "__ALL__") {
                  if (pole.items.length === 0) {
                    tableBodyHtml = `<tr><td colspan="9" class="pole-cat-empty-prompt">ยังไม่มีอุปกรณ์บนต้นนี้ — เลือก <strong>หมวดงาน</strong> ด้านบน หรือกด <strong>"+ เพิ่มต้นเสา/หัวเสา"</strong></td></tr>`;
                  } else {
                    tableBodyHtml = CATEGORIES.map((c) => {
                      const catItems = pole.items.filter((it) => (it.catId || "HV_03.1") === c.id);
                      if (catItems.length === 0) return "";
                      return `<tr class="pole-cat-group-row">
                        <td colspan="9">
                          <div class="pole-cat-group-head">
                            <span>${escapeHtml(c.label)} (${catItems.length} รายการ)</span>
                            <button type="button" class="btn btn-ghost btn-sm btn-jump-cat" data-pidx="${pIdx}" data-catid="${c.id}">เลือกหมวดนี้</button>
                          </div>
                        </td>
                      </tr>` + catItems.map((it, idx) => renderPoleItemRow(it, idx + 1)).join("");
                    }).join("");
                  }
                } else if (filteredItems.length === 0) {
                  tableBodyHtml = `<tr><td colspan="9" style="text-align:center;color:#64748b;padding:14px;">ยังไม่มีอุปกรณ์ในหมวด <strong>${escapeHtml(activeCatObj.label)}</strong> — กด <strong>"+ เพิ่มอุปกรณ์ (${escapeHtml(activeCatObj.label)})"</strong> ด้านล่าง</td></tr>`;
                } else {
                  tableBodyHtml = filteredItems.map((it, idx) => renderPoleItemRow(it, idx + 1)).join("");
                }

                return `
                  <div class="pole-items-box">
                    <div class="pole-items-head">
                      <strong>รายการอุปกรณ์บนเสาต้นที่ ${pIdx + 1} (ติดตั้งใหม่ / รื้อถอน / นำกลับมาใช้ใหม่)</strong>
                      ${
                        activeCatObj
                          ? `<span class="pole-active-cat-badge">กำลังประมาณการหมวด: ${escapeHtml(activeCatObj.label)}</span>`
                          : activeCatId === "__ALL__"
                          ? `<span class="pole-active-cat-badge is-all">กำลังแสดงทั้งหมด ${pole.items.length} รายการ</span>`
                          : `<span class="pole-active-cat-badge is-warn">⚠ ยังไม่ได้เลือกหมวดงาน</span>`
                      }
                    </div>
                    <div class="pole-cat-bar" data-pidx="${pIdx}">
                      <div class="pole-cat-select-row">
                        <label class="pole-cat-bar-label" for="poleCatSel_${pIdx}">1. เลือกหมวดงาน:</label>
                        <select id="poleCatSel_${pIdx}" class="pole-cat-select" data-pidx="${pIdx}">
                          ${catSelectOptsHtml}
                        </select>
                        ${
                          usedCatChipsHtml
                            ? `<div class="pole-cat-used-chips">${usedCatChipsHtml}</div>`
                            : ""
                        }
                      </div>
                    </div>
                    <div class="table-wrap">
                      <table class="data-table">
                        <thead>
                          <tr>
                            <th style="width:40px;">ที่</th>
                            <th class="col-item-name">รายการอุปกรณ์</th>
                            <th style="width:105px;">รหัสพัสดุ</th>
                            <th style="width:60px;">หน่วย</th>
                            <th style="width:76px;" class="num">ติดตั้ง</th>
                            <th style="width:76px;" class="num">รื้อถอน</th>
                            <th style="width:78px;" class="num" title="นำกลับมาใช้">นำกลับฯ</th>
                            <th style="width:160px;">หมายเหตุ</th>
                            <th style="width:120px;">จัดการ</th>
                          </tr>
                        </thead>
                        <tbody>
                          ${tableBodyHtml}
                        </tbody>
                      </table>
                    </div>
                    <div class="pole-items-footer">
                      ${
                        isSpecificCat
                          ? `<button type="button" class="btn btn-primary btn-sm btn-add-pole-item" data-pidx="${pIdx}" data-catid="${activeCatObj.id}">
                               + เพิ่มอุปกรณ์ (${escapeHtml(activeCatObj.label)})
                             </button>`
                          : `<button type="button" class="btn btn-ghost btn-sm btn-add-pole-item is-locked" data-pidx="${pIdx}" data-catid="">
                               + เพิ่มอุปกรณ์ (กรุณาเลือกหมวดงานด้านบนก่อน)
                             </button>`
                      }
                      ${
                        isSpecificCat && filteredItems.length > 0
                          ? `<button type="button" class="btn btn-danger btn-sm btn-clear-pole-cat-items" data-pidx="${pIdx}" data-catid="${activeCatObj.id}">🗑️ ลบในหมวด ${escapeHtml(activeCatObj.label)} (${filteredItems.length})</button>`
                          : ""
                      }
                      ${
                        !isSpecificCat && pole.items.length > 0
                          ? `<button type="button" class="btn btn-danger btn-sm btn-clear-pole-items" data-pidx="${pIdx}">🗑️ ลบอุปกรณ์ทั้งหมด</button>`
                          : ""
                      }
                    </div>
                  </div>
                `;
              })()}
            </div>
          </div>
        `;
      })
      .join("");

    // Toggle collapse/expand per pole card
    container.querySelectorAll(".pole-card-head").forEach((head) => {
      head.addEventListener("click", (e) => {
        if (e.target.closest(".btn-del-pole")) return;
        const pIdx = Number(head.dataset.pidx);
        const p = state.poles[pIdx];
        if (!p) return;
        p.collapsed = !p.collapsed;
        saveState();
        renderPoles();
      });
    });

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

    container.querySelectorAll(".pole-check-rerender").forEach((el) => {
      el.addEventListener("change", () => {
        const p = state.poles[Number(el.dataset.pidx)];
        if (p) {
          p[el.dataset.field] = el.checked;
          saveState();
          renderPoles();
        }
      });
    });

    container.querySelectorAll(".btn-toggle-cfg2").forEach((btn) => {
      btn.addEventListener("click", () => {
        const p = state.poles[Number(btn.dataset.pidx)];
        if (!p) return;
        const isHV = btn.dataset.target === "HV";
        const show = btn.dataset.action === "show";
        if (isHV) {
          p.showConfigHV2 = show;
          if (!show) p.currentConfig2 = "";
        } else {
          p.showConfigLV2 = show;
          if (!show) p.currentConfigLV2 = "";
        }
        saveState();
        renderPoles();
      });
    });

    container.querySelectorAll(".pole-clamp-check").forEach((el) => {
      el.addEventListener("change", () => {
        const p = state.poles[Number(el.dataset.pidx)];
        if (p) {
          p.lvWireClamp = el.checked ? el.value : "";
          saveState();
          renderPoles();
        }
      });
    });

    container.querySelectorAll(".pole-sl-radio").forEach((el) => {
      el.addEventListener("change", () => {
        const p = state.poles[Number(el.dataset.pidx)];
        if (p) {
          if (el.value) {
            p.hasStreetLight = true;
            p.streetLightType = el.value;
          } else {
            p.hasStreetLight = false;
            p.streetLightType = "";
          }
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

    container.querySelectorAll(".pole-cat-select").forEach((sel) => {
      sel.addEventListener("change", () => {
        const pIdx = Number(sel.dataset.pidx);
        const p = state.poles[pIdx];
        if (!p) return;
        p.activeCatId = sel.value || "";
        saveState();
        renderPoles();
      });
    });

    container.querySelectorAll(".pole-cat-pill, .btn-jump-cat").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.pidx);
        const p = state.poles[pIdx];
        if (!p) return;
        p.activeCatId = btn.dataset.catid || "";
        saveState();
        renderPoles();
      });
    });

    container.querySelectorAll(".btn-add-pole-item").forEach((btn) => {
      btn.addEventListener("click", () => addBlankPoleItem(Number(btn.dataset.pidx), btn.dataset.catid || ""));
    });

    container.querySelectorAll(".btn-clear-pole-cat-items").forEach((btn) => {
      btn.addEventListener("click", () => {
        const pIdx = Number(btn.dataset.pidx);
        const catId = btn.dataset.catid;
        const p = state.poles[pIdx];
        if (!p || !catId) return;
        p.items = p.items.filter((x) => (x.catId || "HV_03.1") !== catId);
        saveState();
        renderAll();
      });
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
        if (f === "catId") renderAll();
        else renderSummary();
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
    const mode = state.mode === "estate" ? "estate" : "pole";

    if (mode === "pole") {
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
    } else if (state.estate && state.estate.depts) {
      ESTATE_DEPTS.forEach((dept) => {
        const list = state.estate.depts[dept.key] || [];
        list.forEach((it) => {
          records.push({
            ...it,
            _sourceType: "dept",
            _deptKey: dept.key,
            _poleIdx: -1,
            _sourceLabel: dept.title,
            _ref: it,
          });
        });
      });
    }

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
              if (!selected) return;
              if (scope === "estate-wire") {
                state.estate.wire.code = selected.code;
                state.estate.wire.name = selected.name;
                saveState();
                hideFloatingDropdown();
                renderEstateMode();
                return;
              }
              const targetItem =
                scope === "dept"
                  ? (state.estate?.depts[inp.dataset.dept] || []).find((x) => x.id === id)
                  : scope === "boq" || scope === "extra"
                  ? findSourceItem(inp.dataset.source, Number(inp.dataset.pidx), id)
                  : findSourceItem("pole", Number(inp.dataset.pidx), id);
              if (targetItem) {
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
        if (scope === "estate-wire") {
          state.estate.wire.name = inp.value;
        } else {
          const targetItem =
            scope === "dept"
              ? (state.estate?.depts[inp.dataset.dept] || []).find((x) => x.id === id)
              : scope === "boq" || scope === "extra"
              ? findSourceItem(inp.dataset.source, Number(inp.dataset.pidx), id)
              : findSourceItem("pole", Number(inp.dataset.pidx), id);
          if (targetItem) {
            targetItem.name = inp.value;
          }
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

    const activeAllCats = CATEGORIES.filter((cat) =>
      allRecords.some((it) => it.catId === cat.id && it.code)
    );
    const totalUniqueItems = activeAllCats.reduce((sum, cat) => {
      const codes = new Set(allRecords.filter((it) => it.catId === cat.id && it.code).map((it) => it.code));
      return sum + codes.size;
    }, 0);
    const statsEl = $("boqSummaryStats");
    if (statsEl) {
      const poleInfo = state.mode === "estate" ? "โหมดบ้านจัดสรร" : `${state.poles.length} ต้นเสา`;
      statsEl.innerHTML = `<span class="pill pill-purple">${activeAllCats.length} หมวด · ${totalUniqueItems} รายการ · ${poleInfo}</span>`;
    }

    const sectionsHtml = CATEGORIES.map((cat) => {
      if (boqDeptFilter !== "ALL" && cat.group !== boqDeptFilter) return "";
      const rawItems = allRecords.filter((it) => it.catId === cat.id && it.code);
      if (rawItems.length === 0) return "";

      const mergedMap = new Map();
      rawItems.forEach((it) => {
        upsertBom(mergedMap, it.code, it.name, normalizeUnitLabel(it.unit), it.qtyNew, it.qtyRemove, it.qtyReuse, it.note || "");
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

    const checkRecords = getAllBoqRecords().filter((it) => it.code);
    if (!String(state.meta?.jobName || "").trim() || checkRecords.length === 0) {
      const reasons = [];
      if (!String(state.meta?.jobName || "").trim()) reasons.push("ยังไม่ได้กรอกชื่องาน");
      if (checkRecords.length === 0) reasons.push("ยังไม่มีรายการพัสดุ/ชุดSET");
      if (!confirm(`${reasons.join(" และ ")}\nต้องการ Export ไฟล์ Excel ต่อหรือไม่?`)) return;
    }

    const wb = XLSX.utils.book_new();

    // Sheet 1: ข้อมูลงาน (คงรูปแบบจากไฟล์ ใบถอดประมาณการ AI.xlsx และกรอกตามข้อมูลงานจากเว็บเท่านั้น)
    const tpl = window.PEA_TEMPLATE_SHEETS || {};
    const m = normalizeMeta(state.meta);
    let infoRows = [];
    if (tpl.jobInfo && Array.isArray(tpl.jobInfo.aoa)) {
      infoRows = tpl.jobInfo.aoa.map((r) => r.slice());
      const setCell = (r, c, val) => {
        if (!infoRows[r]) return;
        infoRows[r][c] = val;
      };
      const toNumOrStr = (val) => {
        if (val === "" || val === null || val === undefined) return "";
        const n = Number(val);
        return !Number.isNaN(n) && String(val).trim() !== "" ? n : val;
      };
      setCell(1, 1, m.jobName);
      setCell(2, 1, m.address);
      setCell(3, 1, m.reqNo);
      setCell(
        3,
        3,
        m.reqDate
          ? m.reqDate.startsWith("วันที่")
            ? m.reqDate
            : `วันที่ ${m.reqDate}`
          : "วันที่"
      );
      setCell(3, 7, m.receiptNo);
      setCell(4, 1, m.planNo);
      setCell(5, 1, m.wbsNo);
      setCell(6, 1, toNumOrStr(m.designer));
      setCell(7, 1, toNumOrStr(m.estimator));
      setCell(8, 1, toNumOrStr(m.reviewer));
      setCell(9, 1, toNumOrStr(m.kva));
      setCell(10, 1, toNumOrStr(m.hvInspectKm));
      setCell(11, 1, m.hvTie);
      setCell(12, 1, m.meterDept);
      setCell(12, 2, formatMeterDetailLine(m));
      setCell(13, 1, m.usageType);
      setCell(14, 1, m.terrain);
      setCell(14, 3, m.soil);
      setCell(15, 1, m.trees);
      setCell(16, 1, m.carAccess);
      setCell(16, 3, m.community);
      setCell(17, 1, m.substation);
      setCell(17, 3, m.feeder);
      setCell(17, 5, toNumOrStr(m.distanceKm));
      setCell(18, 0, `รายละเอียดส่วน${m.custOperator || "ผู้ใช้ไฟดำเนินการ"} (ขนาด/จำนวนเสา, ขนาดสาย, ระยะทาง)`);
      setCell(18, 2, toNumOrStr(m.custPoleSize));
      setCell(18, 4, toNumOrStr(m.custPoleQty));
      setCell(18, 6, m.custWireType);
      setCell(18, 8, toNumOrStr(m.custWireDist));
      if (infoRows[18]) {
        const trText = formatCustTransformerLine(m);
        infoRows[18][10] = trText ? "หม้อแปลงที่ติดตั้ง" : "";
        infoRows[18][11] = trText;
      }
      setCell(19, 1, (m.custOperator || "ผู้ใช้ไฟดำเนินการ") === "PEA ดำเนินการ" ? "" : formatEngineerLine(m));
      setCell(22, 1, toNumOrStr(m.hotlineKm));
    } else {
      infoRows = [
        ["ข้อมูลงาน"],
        ["ชื่อ ", m.jobName],
        ["ที่อยู่", m.address],
        ["เลขคำร้อง", m.reqNo, "", m.reqDate ? `วันที่ ${m.reqDate}` : "วันที่", "", "", "เลขที่ใบเสร็จ ", m.receiptNo],
        ["เลขแผนผัง", m.planNo],
        ["เลข WBS", m.wbsNo],
      ];
    }
    const wsInfo = XLSX.utils.aoa_to_sheet(infoRows);
    wsInfo["!cols"] = [
      { wch: 48 },
      { wch: 30 },
      { wch: 16 },
      { wch: 24 },
      { wch: 12 },
      { wch: 10 },
      { wch: 18 },
      { wch: 12 },
      { wch: 10 },
      { wch: 14 },
      { wch: 18 },
      { wch: 24 },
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
