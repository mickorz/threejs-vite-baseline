// T19：为新模块符号赋语义名（manifest.semanticName），重点符号人工命名，其余待命名
import fs from "node:fs";
const SEMANTIC = {
  Tf: "readWriteLocalStorage", Af: "fetchApiJson", jf: "isClientSideApiError", Mf: "delayMs", Nf: "pickEarliestDoneHash", $f: "waitForGameFonts", wf: "apiPostRequestConfig", Ef: "deviceIdFormatRegex", bf: "lsKeyDeviceId", xf: "lsKeyPlayerName", Sf: "lsKeySentTicket", Cf: "lsKeyKeptEntry",
  Hf: "buildShareResultText", Uf: "buildXIntentPostUrl", Wf: "prefersNativeShareSheet", Qf: "captureShareCanvas", ep: "renderShareJpegFile", tp: "canShareImageFiles", np: "canSharePayload", Rf: "runTitleSlashFx",
  af: "formatTofuPercent", of: "formatMedian", lf: "inputRepeatAccel", uf: "encodeMoveLog", cf: "buildRunSummaryLine", sf: "buildZoneStatsRows", Z: "querySelector", rp: "stageEl", ip: "sayEl", ap: "hintEl", op: "hudEl", sp: "titleEl", cp: "resultEl", lp: "resumeEl", up: "bookEl", dp: "rankEl", fp: "loadEl", mp: "showFatalLoadError", Bp: "scheduleHintHide", Vp: "showSayMessage", Hp: "clearSayMessage", Yp: "setConnectingUi", Xp: "cancelEntryUi", Zp: "startRun", Qp: "refreshHint", rm: "updateHudNumbers", om: "finishRun", um: "showResultView", Bm: "backToTitle", Vm: "openPracticeDialog", Um: "openRankDialog", Km: "pauseGame", ih: "handleResize", rh: "mainLoopFrame", Ym: "gameFixedStep", eh: "adaptFrameQuality", Zm: "measureFrameRate", qp: "sleepPromise", zm: "shareResult", Am: "submitRankEntry", Dm: "retryPendingEntry", Em: "flushPendingEntry", wm: "withEntryGuard", Sm: "confirmReentryGuard", jm: "queueRankSubmit", Pp: "isAnyDialogOpen", Fp: "resetPointerState", Ip: "readMoveInput", qm: "vibrateIfAllowed", $d: "loadRunLogs", Xd: "isValidRunLog", nf: "saveRunLog", tf: "loadBestRecord", rf: "wipeGameStorage", ef: "isScoreBetter", Yd: "isFiniteNumber", Zd: "safeStorageRead", Qd: "safeStorageWrite",
};
const m = JSON.parse(fs.readFileSync("docs/migration/migration-manifest.json", "utf8"));
let named = 0, total = 0;
for (const mod of m.modules) {
  for (const s of mod.symbols) {
    if (mod.batch !== "3.3") continue;
    total++;
    if (SEMANTIC[s.name]) { s.semanticName = SEMANTIC[s.name]; named++; }
  }
}
fs.writeFileSync("docs/migration/migration-manifest.json", JSON.stringify(m, null, 2));
console.log(`语义名已赋: ${named}/${total}（其余标注待命名，下批补充）`);
