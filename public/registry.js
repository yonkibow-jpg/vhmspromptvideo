/* Cinematic Prompt Engine — Model Registry (data only).
   Families -> versions (profiles) -> provider endpoints.
   Every capability carries a claim label: VERIFIED (stated by a cited source),
   PARTIAL (stated by a secondary/provider source, pre-launch article, or sources disagree),
   UNVERIFIED (not stated by any source we read; the app never emits syntax for it),
   DEPRECATED (the cited source says the model/endpoint was retired).
   Update this file (or import a profile JSON in Settings) to change model knowledge
   without touching app logic. Verification date: REGISTRY_VERIFIED_AT. */
(function (root) {
  'use strict';
  var AT = '2026-12-18';

  // feature helper: [value, claim, note]
  function F(v, c, n) { return n ? [v, c, n] : [v, c]; }
  var V = 'VERIFIED', P = 'PARTIAL', U = 'UNVERIFIED', D = 'DEPRECATED';

  var SRC = {
    seedRep: { title: 'Replicate — bytedance/seedance-2.0 (llms.txt, org resmi ByteDance)', url: 'https://replicate.com/bytedance/seedance-2.0/llms.txt', kind: 'provider' },
    seedFastFal: { title: 'fal.ai — Seedance 2.0 Fast API', url: 'https://fal.ai/docs/model-api-reference/video-generation-api/bytedance-seedance-2.0-fast.md', kind: 'provider' },
    seed25Krea: { title: 'Krea API — Seedance 2.5', url: 'https://www.krea.ai/docs/api-reference/video/seedance-25.md', kind: 'provider' },
    runwayModels: { title: 'Runway API — Models guide (model pihak ketiga di Runway API)', url: 'https://docs.dev.runwayml.com/guides/models/', kind: 'provider' },
    klingFal3: { title: 'fal.ai — Kling Video v3 Pro API', url: 'https://fal.ai/docs/model-api-reference/video-generation-api/kling-video-v3-pro.md', kind: 'provider' },
    kling4vs3: { title: 'Kling blog — Kling 4.0 vs 3.0', url: 'https://kling.ai/blog/kling-4-vs-3', kind: 'official' },
    kling4Fal: { title: 'fal.ai Learn — What is Kling 4.0 (pra-rilis, 30 Sep 2026)', url: 'https://fal.ai/learn/tools/what-is-kling-4-0', kind: 'press' },
    kling45: { title: 'Kling blog — Kling 4.5 Preview is Now Live (14 Des 2026)', url: 'https://kling.ai/blog/kling45preview-is-now-live-subscribers-get-early-access', kind: 'official' },
    runwayCf: { title: 'Cloudflare AI — runwayml/gen-4.5', url: 'https://developers.cloudflare.com/ai/models/runwayml/gen-4.5/index.md', kind: 'provider' },
    runwayAcademy: { title: 'Runway Academy prompt guide', url: 'https://academy.runwayml.com/prompt-guide', kind: 'official' },
    veoGemini: { title: 'Gemini API — Video generation (status Veo 3.1 preview: dimatikan 22 Okt 2026)', url: 'https://ai.google.dev/gemini-api/docs/video', kind: 'official' },
    veoGeminiOld: { title: 'Gemini API — Generate videos with Veo 3.1 (spesifikasi v1.0, sebelum shutdown)', url: 'https://ai.google.dev/gemini-api/docs/veo', kind: 'official' },
    omni: { title: 'Gemini API — Generate and edit videos with Gemini Omni Flash', url: 'https://ai.google.dev/gemini-api/docs/omni', kind: 'official' },
    wan26Vercel: { title: 'Vercel AI Gateway — wan-v2.6-t2v', url: 'https://vercel.com/ai-gateway/models/wan-v2.6-t2v', kind: 'provider' },
    wan27Ali: { title: 'Alibaba Cloud Model Studio — Wan2.7-T2V API Reference', url: 'https://help.aliyun.com/en/model-studio/text-to-video-api-reference', kind: 'official' },
    wan27I2V: { title: 'Alibaba Cloud Model Studio — Wan 2.7 Image-to-video guide', url: 'https://help.aliyun.com/en/model-studio/wan-image-to-video-guide', kind: 'official' },
    hailuoMM: { title: 'MiniMax API — Video Generation (T2V)', url: 'https://platform.minimax.io/docs/api-reference/video-generation-t2v', kind: 'official' },
    hailuoIntro: { title: 'MiniMax API — Video generation intro (daftar model)', url: 'https://platform.minimax.io/docs/api-reference/video-generation-intro', kind: 'official' },
    h3Ali: { title: 'Alibaba Cloud Model Studio — MiniMax-H3', url: 'https://help.aliyun.com/en/model-studio/minimax-h3', kind: 'provider' },
    h3Vercel: { title: 'Vercel AI Gateway — minimax/minimax-h3', url: 'https://vercel.com/ai-gateway/models/minimax-h3', kind: 'provider' },
    lumaGuide: { title: 'Luma — Video Models Field Guide', url: 'https://lumalabs.ai/learning-center/articles/luma-video-models-field-guide', kind: 'official' },
    luma32: { title: 'Luma — Introducing Ray3.2 (9 Jun 2026)', url: 'https://lumalabs.ai/news/introducing-ray-3-2', kind: 'official' },
    luma32Rep: { title: 'Replicate — luma/ray-3.2 (org resmi Luma)', url: 'https://replicate.com/luma/ray-3.2', kind: 'provider' }
  };

  var FAMILIES = [
    { id: 'seedance', name: 'Seedance', vendor: 'ByteDance', defaultVersion: 'seedance-2.0' },
    { id: 'kling', name: 'Kling', vendor: 'Kuaishou', defaultVersion: 'kling-3.0' },
    { id: 'runway', name: 'Runway Gen', vendor: 'Runway', defaultVersion: 'runway-gen4.5' },
    { id: 'google', name: 'Google Veo / Gemini Omni', vendor: 'Google', defaultVersion: 'gemini-omni-1.1-flash' },
    { id: 'wan', name: 'Wan', vendor: 'Alibaba', defaultVersion: 'wan-2.7' },
    { id: 'minimax', name: 'MiniMax Hailuo / H3', vendor: 'MiniMax', defaultVersion: 'hailuo-2.3' },
    { id: 'luma', name: 'Luma Ray', vendor: 'Luma AI', defaultVersion: 'luma-ray3' }
  ];

  // v1.0 ids -> v1.1 version ids (stored projects/settings keep working)
  var ALIASES = { seedance: 'seedance-2.0', kling: 'kling-3.0', runway: 'runway-gen4.5', veo: 'veo-3.1', wan: 'wan-2.6', hailuo: 'hailuo-2.3', luma: 'luma-ray3' };

  var VERSIONS = [
    /* ------------------------------ Seedance ------------------------------ */
    {
      id: 'seedance-2.0', family: 'seedance', version: '2.0', name: 'Seedance 2.0', vendor: 'ByteDance', adapter: 'seedance', status: 'verified', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.seedRep, SRC.runwayModels],
      providers: [
        { name: 'Replicate', kind: 'third-party', modelId: 'bytedance/seedance-2.0', url: SRC.seedRep.url, note: 'Dipublikasikan org bytedance di Replicate.' },
        { name: 'Runway API', kind: 'third-party', modelId: 'seedance2', url: SRC.runwayModels.url, note: 'Text + image refs, durasi "configurable", audio opsional.' },
        { name: 'BytePlus ModelArk', kind: 'native', modelId: null, url: null, note: 'Penyedia native; ID model & dokumen resmi tidak diverifikasi di sesi ini.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (first frame, optional last frame)', 'Multi-reference: up to 9 images, 3 videos (≤15s total), 3 audio (≤15s total, needs an image or video)', 'Video editing (state what to change and what to keep)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('yes', V, 'maks 9 gambar'), videoRef: F('yes', V, 'maks 3 video, total ≤15 dt'), keyframes: F('no', P, 'hanya first/last frame'), charRef: F('yes', V, 'reference_images → [ImageN]'), camera: F('natural', P, 'bahasa natural'), motionControl: F('unknown', U), audio: F('yes', V), dialogue: F('yes', V, 'dialog dalam tanda kutip ganda'), lipSync: F('unknown', U), negative: F('no', P, 'parameter tidak ada di skema'), multiShot: F('prompt', P, 'beat bertimecode di prompt'), extend: F('unknown', U), edit: F('yes', V) },
      promptMax: { chars: 4000, verified: true, note: 'Maks 4.000 karakter; BytePlus menyarankan < 600 kata.' },
      durations: { type: 'range', min: 4, max: 15, auto: true, verified: false, note: 'Integer detik, -1 = otomatis. Rentang 2.0 tidak tercantum di sumber; 4–15 dt dari varian 2.0 Fast (fal). PARTIAL.' },
      aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9', 'adaptive'],
      resolutions: ['480p', '720p', '4K (disebut di deskripsi parameter)'],
      negative: { support: 'no', note: 'Tidak ada parameter negative prompt di skema — tidak dihasilkan. Hal yang dihindari ditulis sebagai instruksi positif.' },
      audio: { support: 'yes', note: 'generate_audio: dialog, SFX, musik tersinkron. Dialog ditulis dalam tanda kutip ganda.' },
      characterRef: { strategy: 'Unggah gambar referensi karakter (reference_images), rujuk di prompt sebagai [Image1], [Image2]…', syntax: '[ImageN]' },
      refTag: { kind: 'image', format: '[ImageN]', workflow: 'reference_images (tidak bisa digabung dengan first/last frame)' },
      cameraSyntax: 'natural', multiShot: 'timeline',
      camera: 'Bahasa natural, spesifik per beat waktu.', motion: 'Urutan aksi bertimecode (0–3s, 3–6s…).',
      structure: ['Subject & references', 'Timed action beats', 'Camera', 'Style & lighting', 'Audio (dialog dalam kutip)'],
      recommended: { duration: 'Mulai 5 dt saat eksperimen', resolution: '720p untuk iterasi', aspect: 'sesuai sumber', generate_audio: 'true bila sumber punya audio' },
      limitations: ['Referensi first/last frame tidak bisa digabung dengan reference images.', 'Rentang durasi resmi 2.0 tidak tercantum di sumber.']
    },
    {
      id: 'seedance-2.0-fast', family: 'seedance', version: '2.0 Fast', name: 'Seedance 2.0 Fast', vendor: 'ByteDance', adapter: 'seedance', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.seedFastFal, SRC.runwayModels],
      providers: [
        { name: 'fal.ai', kind: 'third-party', modelId: 'bytedance/seedance-2.0/fast/text-to-video · /image-to-video · /reference-to-video', url: SRC.seedFastFal.url },
        { name: 'Runway API', kind: 'third-party', modelId: 'seedance2_fast', url: SRC.runwayModels.url, note: '480p/720p.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (image_url + optional end_image_url)', 'Reference-to-video: ≤9 gambar, ≤3 video (2–15 dt total), ≤3 audio (≤15 dt, butuh gambar/video); total ≤12 file'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('yes', V, 'maks 9 gambar'), videoRef: F('yes', V, 'maks 3'), keyframes: F('no', P), charRef: F('yes', P, 'via reference-to-video; sintaks tag tidak diverifikasi'), camera: F('natural', P), motionControl: F('unknown', U), audio: F('yes', V, 'generate_audio default true'), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('prompt', P), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 4000, verified: false, note: 'Batas tidak tercantum di sumber varian Fast; 4.000 diasumsikan sama dengan 2.0.' },
      durations: { type: 'range', min: 4, max: 15, auto: true, verified: true, note: '"auto" (default) atau 4–15 dt (fal).' },
      aspectRatios: ['auto', '21:9', '16:9', '4:3', '1:1', '3:4', '9:16'],
      resolutions: ['480p', '720p (default)'],
      negative: { support: 'unverified', note: 'Tidak disebut di sumber — tidak dihasilkan.' },
      audio: { support: 'yes', note: 'generate_audio (default true).' },
      characterRef: { strategy: 'Gunakan endpoint reference-to-video dengan gambar karakter; tulis identitas dengan teks yang sama di setiap prompt.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'timeline',
      camera: 'Bahasa natural.', motion: 'Beat aksi berurutan.',
      structure: ['Subject', 'Timed action beats', 'Camera', 'Style & lighting', 'Audio'],
      recommended: { resolution: '480p untuk draft, 720p final', duration: 'auto atau sesuai shot' },
      limitations: ['Resolusi maks 720p.', 'Sintaks rujukan gambar di prompt untuk varian Fast tidak diverifikasi — aplikasi tidak menulis tag.']
    },
    {
      id: 'seedance-2.5', family: 'seedance', version: '2.5', name: 'Seedance 2.5', vendor: 'ByteDance', adapter: 'seedance', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.seed25Krea, SRC.runwayModels],
      providers: [
        { name: 'Krea API', kind: 'third-party', modelId: 'POST /generate/video/bytedance/seedance-2-5', url: SRC.seed25Krea.url, note: 'Referensi: ≤30 gambar, ≤10 video, ≤10 audio (batas khusus Krea).' },
        { name: 'Runway API', kind: 'third-party', modelId: 'seedance2_5 · seedance2_5_flash', url: SRC.runwayModels.url, note: '2.5: 4–30 dt atau auto, 480p–4K, audio. 2.5 Flash: ≤30 dt, 480p/720p.' }
      ],
      workflows: ['Text-to-video', 'Start/end image', 'Reference images/videos/audio', 'Draft 480p → render final'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('yes', P, 'jumlah berbeda per penyedia'), videoRef: F('yes', P), keyframes: F('no', U), charRef: F('yes', P), camera: F('natural', U), motionControl: F('unknown', U), audio: F('yes', V, 'generate_audio default true'), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('no', P, 'skema Krea menolak properti tambahan'), multiShot: F('prompt', U), extend: F('unknown', U), edit: F('yes', P, 'reference-video edit') },
      promptMax: { chars: 4000, verified: false, note: 'Batas tidak tercantum; 4.000 diasumsikan (batas aman).' },
      durations: { type: 'range', min: 4, max: 30, verified: true, note: '4–30 dt (Krea & Runway API); Runway juga menyebut "auto".' },
      aspectRatios: ['16:9', '4:3', '1:1', '3:4', '9:16', '21:9'],
      resolutions: ['480p', '720p', '1080p', '4K'],
      negative: { support: 'no', note: 'Tidak didukung di skema penyedia — tidak dihasilkan.' },
      audio: { support: 'yes', note: 'generate_audio default true.' },
      characterRef: { strategy: 'Unggah gambar referensi via penyedia; sintaks rujukan di prompt tidak diverifikasi — ulangi deskripsi identitas.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'timeline',
      camera: 'Bahasa natural.', motion: 'Beat aksi berurutan.',
      structure: ['Subject', 'Timed action beats', 'Camera', 'Style & lighting', 'Audio'],
      recommended: { draft: 'true untuk iterasi (480p)', resolution: '1080p/4K final' },
      limitations: ['Dokumen resmi ByteDance/BytePlus untuk 2.5 tidak ditemukan di sesi ini; data dari penyedia pihak ketiga.']
    },
    /* -------------------------------- Kling -------------------------------- */
    {
      id: 'kling-3.0', family: 'kling', version: '3.0', name: 'Kling 3.0', vendor: 'Kuaishou', adapter: 'kling', status: 'verified', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.klingFal3, SRC.runwayModels],
      providers: [
        { name: 'fal.ai', kind: 'third-party', modelId: 'kling-video v3 pro', url: SRC.klingFal3.url },
        { name: 'Runway API', kind: 'third-party', modelId: 'kling3.0_pro · kling3.0_standard · kling3.0_4k', url: SRC.runwayModels.url, note: '3–15 dt; 1080p / 720p / 4K; audio opsional.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video dengan elements (@Element1…)', 'Multi-shot via multi_prompt (prompt + durasi per shot)', 'Motion control (gambar + video referensi gerak)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('unknown', U), multiRef: F('yes', V, 'elements'), videoRef: F('yes', V, 'element dari video / motion control'), keyframes: F('unknown', U), charRef: F('yes', V, '@ElementN, hanya I2V/motion control'), camera: F('natural', V), motionControl: F('yes', V), audio: F('yes', V), dialogue: F('yes', V, 'Mandarin & Inggris'), lipSync: F('unknown', U), negative: F('yes', V), multiShot: F('multi_prompt', V), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 2500, verified: false, note: 'Batas panjang prompt v3 tidak tercantum; 2.500 karakter dipakai sebagai batas aman (asumsi).' },
      durations: { type: 'range', min: 3, max: 15, verified: true, note: 'v3 Pro API: 3–15 dt.' },
      aspectRatios: ['16:9', '9:16', '1:1'],
      resolutions: ['720p', '1080p', '4K (Runway API kling3.0_4k)'],
      negative: { support: 'yes', note: 'negative_prompt, default "blur, distort, and low quality".' },
      audio: { support: 'yes', note: 'generate_audio (default true). Suara Mandarin & Inggris; bahasa lain diterjemahkan ke Inggris. Ucapan Inggris ditulis huruf kecil kecuali akronim/nama.' },
      speechLowercase: true,
      characterRef: { strategy: 'Elements: set gambar (frontal + referensi) atau video per karakter, dirujuk sebagai @Element1, @Element2 — hanya di image-to-video / motion control.', syntax: '@ElementN' },
      refTag: { kind: 'element', format: '@ElementN', workflow: 'image-to-video / motion control dengan elements' },
      cameraSyntax: 'natural', multiShot: 'multi_prompt',
      camera: 'Bahasa natural; satu gerakan kamera utama per shot.', motion: 'Aksi per shot; multi_prompt untuk sekuens.',
      structure: ['Subject (@Element)', 'Action', 'Camera', 'Environment', 'Lighting & style', 'Audio'],
      recommended: { cfg_scale: '0.5 (default; 0–1)', duration: '5 dt default', shot_type: 'customize untuk rekonstruksi' },
      limitations: ['multi_prompt menimpa prompt.', 'Elements hanya di image-to-video / motion control — tag @Element tidak berlaku di text-to-video.']
    },
    {
      id: 'kling-4.0', family: 'kling', version: '4.0', name: 'Kling 4.0', vendor: 'Kuaishou', adapter: 'kling', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.runwayModels, SRC.kling4Fal, SRC.kling4vs3],
      providers: [
        { name: 'Runway API', kind: 'third-party', modelId: 'kling_4 · kling_4_flash', url: SRC.runwayModels.url, note: 'kling_4: teks, frame, ref gambar/video, edit video; 3–30 dt; 720p/1080p. Flash: 3–20 dt, 720p.' },
        { name: 'fal.ai', kind: 'third-party', modelId: 'kling/v4/text-to-video · kling/v4/image-to-video · kling/v4/video-to-video/edit', url: SRC.kling4Fal.url, note: 'Endpoint disebut di artikel pra-rilis.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (first/last frame, hingga 10 keyframe)', 'Omni Reference (≤10 gambar, ≤5 video, elements)', 'Video edit', 'Prompt per shot (multi-shot)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', P), multiRef: F('yes', P, '≤10 gambar (pra-rilis)'), videoRef: F('yes', P, '≤5 video, 30 dt total'), keyframes: F('yes', P, 'hingga 10'), charRef: F('yes', P, 'elements (≤7); sintaks tag tidak terdokumentasi'), camera: F('natural', U), motionControl: F('unknown', U), audio: F('yes', P, 'stereo'), dialogue: F('yes', P), lipSync: F('yes', P, 'klaim vendor'), negative: F('unknown', U), multiShot: F('per-shot', P, 'nama parameter tidak terdokumentasi'), extend: F('unknown', P, '"coming soon" (pra-rilis)'), edit: F('yes', V) },
      promptMax: { chars: 8000, verified: false, note: 'Blog: hingga 8.000 token. Dipakai 8.000 karakter sebagai batas aman (≤ token).' },
      durations: { type: 'range', min: 3, max: 30, verified: true, note: '3–30 dt (Runway API kling_4; artikel fal). Flash: 3–20 dt.' },
      aspectRatios: ['21:9', '16:9', '1:1', '9:16'],
      resolutions: ['720p', '1080p', '4K (pra-rilis, full model)'],
      negative: { support: 'unverified', note: 'Tidak disebut di sumber 4.0 — tidak dihasilkan.' },
      audio: { support: 'yes', note: 'Audio stereo, lip-sync diklaim lebih akurat (PARTIAL).' },
      characterRef: { strategy: 'Pakai Omni Reference / elements di platform; sintaks tag di prompt tidak terdokumentasi — ulangi deskripsi identitas.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan',
      camera: 'Bahasa natural.', motion: 'Aksi per shot.',
      structure: ['Subject', 'Action', 'Camera', 'Environment', 'Lighting & style', 'Audio'],
      recommended: { duration: 'sesuai shot (≤30 dt)', resolution: '720p iterasi, 1080p final' },
      limitations: ['Sebagian spesifikasi dari artikel pra-rilis; parameter API per penyedia bisa berbeda.', 'Sintaks multi-shot & elements tidak terdokumentasi — aplikasi memakai rencana klip, bukan JSON khusus.']
    },
    {
      id: 'kling-4.5', family: 'kling', version: '4.5 Preview', name: 'Kling 4.5 (Preview)', vendor: 'Kuaishou', adapter: 'kling', status: 'partial', lifecycle: 'preview', verifiedAt: AT,
      sources: [SRC.kling45, SRC.runwayModels],
      providers: [
        { name: 'Kling (app/API enterprise)', kind: 'native', modelId: null, url: SRC.kling45.url, note: 'API untuk pelanggan enterprise & developer terpilih; Precision Mode via API.' },
        { name: 'Runway API', kind: 'third-party', modelId: 'kling_4_5', url: SRC.runwayModels.url, note: 'Teks, first dan/atau last frame; 3–45 dt; 480p (draft) / 1080p; audio selalu aktif; prompt ≤52.000 kar Inggris / 22.000 non-Inggris.' }
      ],
      workflows: ['Text-to-video', 'First dan/atau last frame', 'Draft Mode 480p → final 1080p', 'Multi-shot storytelling dalam satu pass (≤45 dt)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V, 'Runway API'), multiRef: F('unknown', U), videoRef: F('unknown', U), keyframes: F('unknown', U), charRef: F('unknown', U), camera: F('natural', U), motionControl: F('unknown', U), audio: F('yes', V, 'selalu aktif (Runway API); stereo untuk musik'), dialogue: F('yes', V, '+18 bahasa baru'), lipSync: F('yes', P, 'klaim vendor'), negative: F('unknown', U), multiShot: F('prompt', P, 'disebut, tanpa parameter'), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 16000, verified: false, note: 'Blog: ≤16.000 token; Runway API: ≤52.000 kar Inggris. Dipakai 16.000 karakter (batas aman).' },
      durations: { type: 'range', min: 3, max: 45, verified: true, note: 'Hingga 45 dt sekali pass (blog); 3–45 dt (Runway API).' },
      aspectRatios: [],
      resolutions: ['480p (Draft Mode)', '1080p'],
      negative: { support: 'unverified', note: 'Tidak disebut — tidak dihasilkan.' },
      audio: { support: 'yes', note: 'Audio native selalu aktif; dialog multi-bahasa; lip-sync diklaim lebih presisi.' },
      characterRef: { strategy: 'Belum terdokumentasi untuk 4.5 Preview — gunakan first frame berisi karakter dan teks identitas yang sama.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan',
      camera: 'Bahasa natural.', motion: 'Aksi berurutan; shot order eksplisit.',
      structure: ['Subject', 'Action', 'Camera', 'Environment', 'Lighting & style', 'Audio/dialog'],
      recommended: { draft: 'Draft Mode 480p untuk iterasi', final: '1080p' },
      limitations: ['Status PREVIEW: spesifikasi dapat berubah.', 'Rasio aspek tidak disebut sumber — aplikasi tidak menyarankan rasio.']
    },
    /* -------------------------------- Runway ------------------------------- */
    {
      id: 'runway-gen4.5', family: 'runway', version: 'Gen-4.5', name: 'Runway Gen-4.5', vendor: 'Runway', adapter: 'runway', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.runwayCf, SRC.runwayAcademy, SRC.runwayModels],
      providers: [
        { name: 'Runway API', kind: 'native', modelId: 'gen4.5', url: SRC.runwayModels.url, note: 'Input teks & gambar; durasi/resolusi tidak dirinci di halaman models.' },
        { name: 'Cloudflare AI', kind: 'third-party', modelId: 'runwayml/gen-4.5', url: SRC.runwayCf.url, note: 'prompt 1–1000 kar, durasi 2–10, ratio enum, seed.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (image_input)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('unknown', U), multiRef: F('unknown', U), videoRef: F('no', P), keyframes: F('unknown', U), charRef: F('partial', P, 'image_input sebagai first frame'), camera: F('natural', V, 'Runway Academy'), motionControl: F('unknown', U), audio: F('unknown', U), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('no', P, 'satu shot per generasi'), extend: F('unknown', U), edit: F('no', P, 'edit video = Aleph') },
      promptMax: { chars: 1000, verified: true, note: 'Prompt 1–1.000 karakter.' },
      durations: { type: 'range', min: 2, max: 10, verified: true, note: '2–10 dt, default 5 (Cloudflare).' },
      aspectRatios: ['1280:720', '720:1280', '1104:832', '960:960', '832:1104', '1584:672'],
      resolutions: ['ditentukan oleh ratio'],
      negative: { support: 'unverified', note: 'Tidak ada parameter negative prompt di sumber. Gunakan frasa positif.' },
      audio: { support: 'unverified', note: 'Audio tidak disebut di sumber — tidak dihasilkan.' },
      characterRef: { strategy: 'Gunakan image_input (frame karakter) sebagai first frame; deskripsi teks tetap konsisten.', syntax: 'image_input' },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan',
      camera: 'Sebut gerakan kamera di awal, satu shot kontinu per generasi.', motion: 'Satu aksi utama, deskripsi fisik jelas.',
      structure: ['Camera move + framing', 'Subject & action', 'Environment', 'Lighting/style'],
      recommended: { duration: '5–10 dt', ratio: 'paling dekat dengan sumber' },
      limitations: ['Batas 1.000 karakter: deskripsi panjang harus dipadatkan.', 'Satu generasi = satu shot; sekuens disusun di editing.', 'Penerus Gen-4.5 untuk text-to-video tidak ditemukan di dokumen Runway API (aleph2 = edit video/keyframe, bukan pengganti T2V).']
    },
    /* ------------------------------- Google -------------------------------- */
    {
      id: 'veo-3.1', family: 'google', version: '3.1', name: 'Google Veo 3.1', vendor: 'Google', adapter: 'veo', status: 'deprecated', lifecycle: 'deprecated', verifiedAt: AT,
      deprecatedScope: 'hanya ID preview Veo 3.1 di Gemini API (dimatikan 22 Okt 2026). Jalur lain seperti Gemini Enterprise Agent Platform / Vertex dan Runway API tidak dinyatakan dihentikan oleh sumber itu, dan statusnya belum diverifikasi.',
      sources: [SRC.veoGemini, SRC.veoGeminiOld, SRC.runwayModels],
      providers: [
        { name: 'Gemini API', kind: 'native', modelId: 'veo-3.1-generate-preview · veo-3.1-fast-generate-preview · veo-3.1-lite-generate-preview', url: SRC.veoGemini.url, note: 'DEPRECATED: dimatikan 22 Okt 2026 menurut dokumen Gemini API.' },
        { name: 'Gemini Enterprise Agent Platform', kind: 'native', modelId: null, url: null, note: 'Disebut dokumen Gemini API sebagai alternatif migrasi; spesifikasi tidak diverifikasi ulang di sesi ini.' },
        { name: 'Runway API', kind: 'third-party', modelId: 'veo3.1 · veo3.1_fast', url: SRC.runwayModels.url, note: 'Audio dengan ucapan.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (first frame + optional lastFrame)', 'Reference images (≤3, type asset, durasi 8 dt)', 'Extension (+7 dt per langkah, hingga 148 dt, 720p)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('yes', V, '≤3 gambar'), videoRef: F('no', P), keyframes: F('no', P), charRef: F('yes', V, 'referenceImages asset'), camera: F('natural', V), motionControl: F('unknown', U), audio: F('yes', V), dialogue: F('yes', V), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('no', P), extend: F('yes', V), edit: F('unknown', U) },
      promptMax: { chars: 4000, verified: false, note: 'Input teks 1.024 token (≈4.000 karakter, estimasi).' },
      durations: { type: 'enum', values: [4, 6, 8], verified: true, note: '"4", "6", "8". Wajib 8 untuk 1080p/4K, reference images, dan extension (dokumen sebelum shutdown).' },
      aspectRatios: ['16:9', '9:16'],
      resolutions: ['720p', '1080p (8 dt)', '4K (8 dt, bukan Lite)'],
      negative: { support: 'unverified', note: 'Dokumen Gemini API tidak menyebut negativePrompt untuk Veo 3.1 — v1.1 tidak lagi menghasilkan negative prompt (perbaikan dari v1.0).' },
      audio: { support: 'yes', note: 'Audio native selalu aktif. Dialog dalam tanda kutip; SFX dan ambience dideskripsikan eksplisit.' },
      characterRef: { strategy: 'Hingga 3 reference images (referenceType "asset") untuk orang/karakter/produk; butuh durasi 8 dt.', syntax: 'referenceImages' },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan',
      camera: 'Bahasa sinematografi natural (shot type, gerakan, lensa).', motion: 'Aksi berurutan dalam 4–8 dt.',
      structure: ['Shot & camera', 'Subject', 'Action', 'Setting', 'Style & lighting', 'Audio: dialog, SFX, ambience'],
      recommended: { duration: '8 dt', resolution: '720p untuk iterasi, 1080p final', aspect: '16:9 atau 9:16' },
      limitations: ['DEPRECATED di Gemini API: ID preview dimatikan 22 Okt 2026; migrasi ke Gemini Omni Flash atau Veo di Gemini Enterprise Agent Platform.', 'Shot > 8 dt harus dipecah atau memakai extension.', 'Output ber-watermark SynthID.']
    },
    {
      id: 'gemini-omni-1.1-flash', family: 'google', version: 'Omni 1.1 Flash', name: 'Gemini Omni 1.1 Flash', vendor: 'Google', adapter: 'veo', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.omni, SRC.veoGemini, SRC.runwayModels],
      providers: [
        { name: 'Gemini API (Interactions API)', kind: 'native', modelId: 'gemini-omni-1.1-flash', url: SRC.omni.url, note: 'POST /v1beta/interactions; task: text_to_video | image_to_video | reference_to_video | edit | extend.' },
        { name: 'Runway API', kind: 'third-party', modelId: 'gemini_omni_flash_1.1 · gemini_omni_flash_1.2', url: SRC.runwayModels.url, note: 'Versi 1.2: keyframes, refs, edit/extend, 360p–4K (pihak ketiga).' }
      ],
      workflows: ['Text-to-video', 'Image-to-video', 'Reference-to-video (gambar; ≤3 klip video ≤3 dt)', 'First/last frame via tag <FIRST_FRAME> / <LAST_FRAME>', 'Edit multi-turn (previous_interaction_id)', 'Extend (menambah di akhir klip)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V, '<FIRST_FRAME>/<LAST_FRAME>'), multiRef: F('yes', V, 'jumlah maks tidak disebut'), videoRef: F('yes', V, '≤3 klip × ≤3 dt; audionya diabaikan'), keyframes: F('unknown', U), charRef: F('yes', P, 'reference_to_video'), camera: F('natural', U), motionControl: F('unknown', U), audio: F('yes', V, 'track audio default'), dialogue: F('yes', P, 'dialog didukung di extension video hasil generate'), lipSync: F('unknown', U), negative: F('no', V, 'field negative prompt tidak didukung'), multiShot: F('unknown', U), extend: F('yes', V), edit: F('yes', V) },
      promptMax: { chars: 2000, verified: false, note: 'Batas input tidak disebut; 2.000 karakter dipakai sebagai batas aman (asumsi). Hanya bahasa Inggris yang didukung penuh.' },
      durations: { type: 'unknown', verified: false, note: 'Durasi generasi baru tidak disebut. Extension menambah hingga total 40 dt (dokumen tidak konsisten: "3–10 dt" vs "10 dt" per extension). Video unggahan untuk edit ≤10 dt.' },
      aspectRatios: ['16:9', '9:16'],
      resolutions: ['360p', '720p (default)', '1080p (upscaled)', '4K (upscaled)'],
      negative: { support: 'no', note: 'Field negative prompt tidak didukung; larangan ditulis di teks prompt (mis. "No dialogue").' },
      audio: { support: 'yes', note: 'Audio ditambahkan default; deskripsikan audio di prompt. Edit suara tidak didukung.' },
      characterRef: { strategy: 'task reference_to_video dengan gambar karakter; first/last frame lewat tag <FIRST_FRAME>/<LAST_FRAME>.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan', englishOnly: true,
      camera: 'Bahasa sinematografi natural.', motion: 'Aksi berurutan; paling baik untuk video pendek.',
      structure: ['Shot & camera', 'Subject', 'Action', 'Setting', 'Style & lighting', 'Audio'],
      recommended: { resolution: '720p (default) untuk iterasi', aspect: '16:9 atau 9:16', language: 'English' },
      limitations: ['Durasi generasi tidak terdokumentasi — aplikasi tidak menetapkan durasi.', 'Edit/extend video unggahan tidak tersedia di EEA, Swiss, dan UK.', 'Bahasa selain Inggris belum diuji oleh Google.', 'Output ber-watermark SynthID.']
    },
    /* --------------------------------- Wan --------------------------------- */
    {
      id: 'wan-2.6', family: 'wan', version: '2.6', name: 'Wan 2.6', vendor: 'Alibaba', adapter: 'wan', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.wan26Vercel, SRC.wan27Ali],
      providers: [{ name: 'Vercel AI Gateway', kind: 'third-party', modelId: 'wan-v2.6-t2v · wan-v2.6-i2v · wan-v2.6-r2v', url: SRC.wan26Vercel.url }],
      workflows: ['Text-to-video (multi-shot otomatis dari struktur naratif)', 'Image-to-video (wan-v2.6-i2v)', 'Reference-to-video (wan-v2.6-r2v)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('unknown', U), multiRef: F('yes', P, 'r2v'), videoRef: F('unknown', U), keyframes: F('unknown', U), charRef: F('yes', P, 'r2v'), camera: F('natural', P), motionControl: F('unknown', U), audio: F('yes', V), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('prompt', P, 'shot_type (dihapus di 2.7)'), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 2000, verified: false, note: 'Batas tidak tercantum di sumber; 2.000 karakter dipakai sebagai batas aman (asumsi).' },
      durations: { type: 'range', min: 5, max: 15, verified: true, note: '5–15 dt, 24 fps.' },
      aspectRatios: ['16:9', '9:16', '1:1', '4:3', '3:4'],
      resolutions: ['720p', '1080p'],
      negative: { support: 'unverified', note: 'Tidak disebut di sumber — tidak dihasilkan.' },
      audio: { support: 'yes', note: 'Audio (ambience, efek, musik) dihasilkan dalam pass yang sama.' },
      characterRef: { strategy: 'Pakai varian r2v / i2v untuk referensi; di t2v gunakan deskripsi karakter identik di tiap shot.', syntax: 'r2v reference' },
      refTag: null, cameraSyntax: 'natural', multiShot: 'timeline',
      camera: 'Bahasa natural per shot.', motion: 'Struktur "Shot 1 / Shot 2" mendorong cut multi-shot.',
      structure: ['Global style', 'Shot list naratif bertimecode', 'Camera per shot', 'Audio'],
      recommended: { duration: 'sesuai total shot (≤15 dt)', resolution: '1080p final' },
      limitations: ['Jumlah cut dipengaruhi narasi, bukan parameter.', 'Migrasi ke 2.7: field size → resolution + ratio, shot_type dihapus (Alibaba FAQ).']
    },
    {
      id: 'wan-2.7', family: 'wan', version: '2.7', name: 'Wan 2.7', vendor: 'Alibaba', adapter: 'wan', status: 'verified', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.wan27Ali, SRC.wan27I2V],
      providers: [
        { name: 'Alibaba Cloud Model Studio', kind: 'native', modelId: 'wan2.7-t2v (snapshot wan2.7-t2v-2026-06-12)', url: SRC.wan27Ali.url, note: 'Endpoint Beijing & Singapura; model, endpoint, dan API key harus satu region.' },
        { name: 'Vercel AI Gateway', kind: 'third-party', modelId: 'alibaba/wan-v2.7-t2v', url: 'https://vercel.com/ai-gateway/models/alibaba/wan-v2.7-t2v.md' },
        { name: 'Cloudflare AI', kind: 'third-party', modelId: 'alibaba/wan-2.7-i2v', url: 'https://developers.cloudflare.com/ai/models/alibaba/wan-2.7-i2v/' }
      ],
      workflows: ['Text-to-video (multi-shot lewat deskripsi prompt / shot bertimecode)', 'Image-to-video (panduan terpisah)', 'Audio kustom (audio_url) atau audio otomatis'],
      features: { t2v: F('yes', V), i2v: F('yes', P, 'halaman panduan ada; parameter tidak dibaca di sesi ini'), firstLast: F('unknown', U), multiRef: F('unknown', U), videoRef: F('unknown', U), keyframes: F('unknown', U), charRef: F('unknown', U), camera: F('natural', P), motionControl: F('unknown', U), audio: F('yes', V, 'otomatis (musik/SFX) atau audio_url'), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('yes', V, '≤500 karakter'), multiShot: F('prompt', V, '"Generate a multi-shot video" / shot bertimecode'), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 5000, verified: true, note: 'prompt ≤5.000 karakter (Inggris & Mandarin).' },
      durations: { type: 'range', min: 2, max: 15, verified: true, note: 'Integer 2–15 dt, default 5.' },
      aspectRatios: ['16:9', '9:16', '1:1', '4:3', '3:4'],
      resolutions: ['720P', '1080P (default)'],
      negative: { support: 'yes', maxChars: 500, note: 'negative_prompt ≤500 karakter (kelebihan dipotong).' },
      audio: { support: 'yes', note: 'Tanpa audio_url model membuat musik latar/SFX yang cocok. audio_url: WAV/MP3 2–30 dt, ≤15 MB.' },
      characterRef: { strategy: 'Text-to-video: ulangi deskripsi identitas yang sama di tiap shot; untuk gambar referensi gunakan alur image-to-video.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'timeline',
      camera: 'Bahasa natural per shot.', motion: 'Shot bertimecode di dalam prompt.',
      structure: ['Global style', 'Shot list bertimecode', 'Camera per shot', 'Audio'],
      recommended: { prompt_extend: 'false untuk RECREATE presisi (default true menulis ulang prompt)', resolution: '720P iterasi, 1080P final', watermark: 'false (default)' },
      limitations: ['shot_type tidak berlaku lagi (deprecated).', 'prompt_extend default true dapat mengubah prompt.', 'Dialog tidak disebut sebagai kemampuan audio otomatis.']
    },
    /* ------------------------------- MiniMax ------------------------------- */
    {
      id: 'hailuo-2.3', family: 'minimax', version: 'Hailuo 2.3', name: 'Hailuo 2.3', vendor: 'MiniMax', adapter: 'hailuo', status: 'verified', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.hailuoMM, SRC.hailuoIntro],
      providers: [{ name: 'MiniMax API', kind: 'native', modelId: 'MiniMax-Hailuo-2.3 · MiniMax-Hailuo-2.3-Fast (I2V)', url: SRC.hailuoIntro.url }],
      workflows: ['Text-to-video', 'Image-to-video', 'Start/End to video & Subject reference (task type di API MiniMax; dukungan per model tidak dirinci)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('unknown', P, 'task Start/End ada; dukungan 2.3 tidak dirinci'), multiRef: F('unknown', U), videoRef: F('no', P), keyframes: F('unknown', U), charRef: F('unknown', P, 'Subject Reference task ada'), camera: F('commands', V, 'perintah [..]'), motionControl: F('unknown', U), audio: F('unknown', U), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('no', P), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 2000, verified: true, note: 'Prompt hingga 2.000 karakter.' },
      durations: { type: 'enum', values: [6, 10], verified: true, note: '768P: 6 atau 10 dt; 1080P: 6 dt saja.' },
      aspectRatios: ['mengikuti resolusi/gambar input'],
      resolutions: ['768P (default)', '1080P (6 dt)'],
      negative: { support: 'unverified', note: 'Tidak disebut di dokumentasi — tidak dihasilkan.' },
      audio: { support: 'unverified', note: 'Tidak disebut di dokumentasi — tidak dihasilkan.' },
      characterRef: { strategy: 'Image-to-video dengan frame karakter; deskripsi teks konsisten.', syntax: 'first frame' },
      refTag: null, cameraSyntax: 'hailuo-brackets', multiShot: 'clip_plan',
      camera: 'Perintah kamera dalam [kurung]: maks 3 per kurung, berurutan sesuai teks.', motion: 'Aksi singkat dan jelas.',
      structure: ['Subject & action', 'Perintah kamera [..] di titik waktunya', 'Environment', 'Lighting/style'],
      recommended: { prompt_optimizer: 'false untuk RECREATE presisi, true untuk REMAKE', duration: '6 dt (1080P) atau 10 dt (768P)' },
      limitations: ['Durasi hanya 6/10 dt; 10 dt hanya di 768P.', 'Prompt optimizer default aktif dan dapat mengubah prompt.']
    },
    {
      id: 'minimax-h3', family: 'minimax', version: 'H3', name: 'MiniMax H3', vendor: 'MiniMax', adapter: 'generic', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.h3Ali, SRC.h3Vercel],
      providers: [
        { name: 'Alibaba Cloud Model Studio', kind: 'third-party', modelId: 'MiniMax/MiniMax-H3', url: SRC.h3Ali.url, note: 'Resolusi 768P dan 2K.' },
        { name: 'Vercel AI Gateway', kind: 'third-party', modelId: 'minimax/minimax-h3', url: SRC.h3Vercel.url, note: '2K saja; 4–15 dt; rilis 30 Jul 2026.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (first frame; first+last frame)', 'Reference-to-video (≤9 gambar, ≤3 video, ≤3 audio ref 2–15 dt)'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('yes', V, '≤9 gambar; tidak bisa digabung dengan keyframe'), videoRef: F('yes', V, '≤3'), keyframes: F('no', P, 'first/last saja'), charRef: F('yes', P, 'reference-to-video'), camera: F('natural', U, 'perintah [..] Hailuo tidak diverifikasi untuk H3'), motionControl: F('unknown', U), audio: F('unknown', U, 'hanya audio referensi yang disebut'), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U), multiShot: F('unknown', U), extend: F('unknown', U), edit: F('unknown', U) },
      promptMax: { chars: 2000, verified: false, note: 'Batas tidak disebut; 2.000 karakter dipakai sebagai batas aman (asumsi).' },
      durations: { type: 'range', min: 4, max: 15, verified: false, note: 'Vercel: 4–15 dt (bagian About menyebut 5–15) — sumber tidak konsisten. PARTIAL.' },
      aspectRatios: ['21:9', '16:9', '4:3', '1:1', '3:4', '9:16', 'adaptive'],
      resolutions: ['768P (Alibaba)', '2K'],
      negative: { support: 'unverified', note: 'Tidak disebut — tidak dihasilkan.' },
      audio: { support: 'unverified', note: 'Generasi audio/dialog tidak disebut di sumber yang dibaca — tidak dihasilkan.' },
      characterRef: { strategy: 'Reference-to-video dengan gambar karakter (tidak bisa digabung dengan mode keyframe).', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan',
      camera: 'Bahasa natural.', motion: 'Aksi jelas berurutan.',
      structure: ['Subject', 'Action', 'Camera', 'Setting', 'Lighting & style'],
      recommended: { resolution: '768P untuk iterasi (bila penyedia mendukung), 2K final' },
      limitations: ['Halaman dokumen MiniMax platform yang dibaca belum mencantumkan H3; data dari penyedia cloud.', 'Resolusi berbeda per penyedia (768P+2K di Alibaba, 2K saja di Vercel).']
    },
    /* -------------------------------- Luma --------------------------------- */
    {
      id: 'luma-ray3', family: 'luma', version: 'Ray3 / Ray3.14', name: 'Luma Ray3 / Ray3.14', vendor: 'Luma AI', adapter: 'luma', status: 'verified', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.lumaGuide],
      providers: [{ name: 'Luma Dream Machine / API', kind: 'native', modelId: null, url: SRC.lumaGuide.url }],
      workflows: ['Text-to-video', 'Image-to-video', 'Keyframes start/end', 'Modify (video-to-video: Adhere/Flex/Reimagine)', 'Character reference (Ray3)', 'Loop'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V), multiRef: F('unknown', U), videoRef: F('yes', V, 'Modify'), keyframes: F('yes', V, 'start/end'), charRef: F('yes', V, 'Ray3'), camera: F('natural', V), motionControl: F('unknown', U), audio: F('no', P), dialogue: F('no', P), lipSync: F('no', P), negative: F('no', V, 'positive only'), multiShot: F('no', P), extend: F('yes', V), edit: F('yes', V, 'Modify') },
      promptMax: { chars: 900, verified: false, note: 'Disarankan ±100 kata, present tense (panduan, bukan batas keras).' },
      durations: { type: 'enum', values: [5, 10], verified: true, note: 'T2V 5/10 dt; I2V 5 dt (Ray3.14); Modify hingga 18 dt; extend ±30 dt.' },
      aspectRatios: ['9:16', '3:4', '1:1', '4:3', '16:9', '21:9'],
      resolutions: ['Draft', '540p', '720p', '1080p', 'HDR/EXR'],
      negative: { support: 'no', note: 'Model "positive only": negative prompt kontraproduktif.' },
      audio: { support: 'no', note: 'Tidak ada audio native (sumber tidak konsisten untuk Ray3.14).' },
      characterRef: { strategy: 'Ray3 Character Reference: gambar referensi memegang identitas, prompt fokus ke adegan dan aksi.', syntax: 'character reference' },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan', positiveOnly: true,
      camera: 'Sebut gerakan kamera secara eksplisit.', motion: 'Kata kerja mid-action + gerakan sekunder (rambut, debu).',
      structure: ['Subject mid-action', 'Secondary motion', 'Camera', 'Setting', 'Light'],
      recommended: { iterate: '720p / Draft', final: '1080p', hdr: 'untuk grading' },
      limitations: ['Hindari "begins to"/"starts to", kata vague (beautiful, stunning), dan kalimat negatif.']
    },
    {
      id: 'luma-ray3.2', family: 'luma', version: 'Ray3.2', name: 'Luma Ray3.2', vendor: 'Luma AI', adapter: 'luma', status: 'partial', lifecycle: 'ga', verifiedAt: AT,
      sources: [SRC.luma32, SRC.luma32Rep],
      providers: [
        { name: 'Luma API', kind: 'native', modelId: null, url: SRC.luma32.url, note: 'API pertama kali tersedia untuk Ray3.2; ID endpoint tidak disebut.' },
        { name: 'Replicate', kind: 'third-party', modelId: 'luma/ray-3.2', url: SRC.luma32Rep.url, note: '5/10 dt; 540p/720p/1080p; start_image/end_image, loop & HDR hanya 5 dt.' }
      ],
      workflows: ['Text-to-video', 'Image-to-video (start_image / end_image)', 'Multi-keyframe (hingga 16 per klip, Luma)', 'Performance tracking & ekspresi wajah (≤8 wajah)', 'Reframe (ubah rasio / extend frame / ganti background)', 'Loop (5 dt)', 'HDR + EXR'],
      features: { t2v: F('yes', V), i2v: F('yes', V), firstLast: F('yes', V, 'bukan untuk klip 10 dt (Replicate)'), multiRef: F('unknown', U), videoRef: F('unknown', U), keyframes: F('yes', V, 'hingga 16 (Luma)'), charRef: F('unknown', U), camera: F('natural', U), motionControl: F('yes', P, 'performance tracking'), audio: F('unknown', U, 'tidak disebut'), dialogue: F('unknown', U), lipSync: F('unknown', U), negative: F('unknown', U, 'Ray3 positive-only; 3.2 tidak disebut'), multiShot: F('unknown', U), extend: F('partial', P, 'Reframe extend frame'), edit: F('partial', P, 'Reframe') },
      promptMax: { chars: 900, verified: false, note: 'Batas tidak disebut; mengikuti panduan Ray3 (±100 kata) sebagai batas aman.' },
      durations: { type: 'enum', values: [5, 10], verified: true, note: 'Replicate: 5 atau 10 dt (10 dt hanya T2V). Luma menyebut klip hingga 20 dt — PARTIAL antar penyedia.' },
      aspectRatios: ['9:16', '3:4', '1:1', '4:3', '16:9', '21:9'],
      resolutions: ['540p', '720p', '1080p', 'HDR (720p/1080p, 5 dt) + EXR'],
      negative: { support: 'unverified', note: 'Tidak disebut untuk 3.2; frasa positif dipakai seperti Ray3.' },
      audio: { support: 'unverified', note: 'Audio tidak disebut di sumber — tidak dihasilkan.' },
      characterRef: { strategy: 'Belum terdokumentasi untuk 3.2; gunakan start_image berisi karakter dan teks identitas yang sama.', syntax: null },
      refTag: null, cameraSyntax: 'natural', multiShot: 'clip_plan', positiveOnly: true,
      camera: 'Sebut gerakan kamera secara eksplisit.', motion: 'Kata kerja mid-action + gerakan sekunder.',
      structure: ['Subject mid-action', 'Secondary motion', 'Camera', 'Setting', 'Light'],
      recommended: { iterate: '540p/720p', final: '1080p', hdr: 'true untuk grading (5 dt)' },
      limitations: ['Klip 10 dt: hanya text-to-video, tanpa start/end image, loop, atau HDR (Replicate).', 'Durasi maks berbeda antara Luma (20 dt) dan Replicate (10 dt).']
    }
  ];

  var FEATURE_LABELS = [['t2v', 'Text-to-video'], ['i2v', 'Image-to-video'], ['firstLast', 'First/last frame'], ['keyframes', 'Keyframes'], ['multiRef', 'Multi-referensi gambar'], ['videoRef', 'Referensi video'], ['charRef', 'Konsistensi karakter'], ['camera', 'Kontrol kamera'], ['motionControl', 'Kontrol gerak'], ['audio', 'Audio native'], ['dialogue', 'Dialog'], ['lipSync', 'Lip-sync'], ['negative', 'Negative prompt'], ['multiShot', 'Multi-shot'], ['extend', 'Extend'], ['edit', 'Edit video']];

  var REG = { REGISTRY_VERIFIED_AT: AT, SOURCES: SRC, FAMILIES: FAMILIES, VERSIONS: VERSIONS, ALIASES: ALIASES, FEATURE_LABELS: FEATURE_LABELS, DEFAULT_MODELS: ['seedance-2.0', 'kling-3.0', 'wan-2.7'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = REG;
  root.CPE_REGISTRY = REG;
})(typeof globalThis !== 'undefined' ? globalThis : this);
