import { icon } from "./icons.mjs?v=9";
import { listeningLessons, recordedAudio, recordedIds } from "./listening-lessons.mjs?v=9";

const lessonNotes = {
  airports:["Follow a conversation at the gate or the baggage counter.","탑승구와 수하물 창구에서 오가는 대화를 들어 보세요."],
  childcare:["Catch the details when two people arrange care for a child.","아이를 돌보는 일정을 조율할 때 꼭 들어야 할 내용을 짚어 보세요."],
  dating:["Listen for interest, hesitation, and how a date went.","호감과 망설임, 데이트 소감이 말에 어떻게 담기는지 들어 보세요."],
  subscriptions:["Work out what changed on a bill or membership.","청구서와 멤버십 조건에서 무엇이 달라졌는지 파악해 보세요."],
  salons:["Hear how a customer and stylist agree on a look.","손님과 디자이너가 원하는 스타일을 맞춰 가는 대화를 들어 보세요."],
  photos:["Follow the exchange before and after someone takes a photo.","사진을 찍기 전후에 주고받는 말을 들어 보세요."]
};
function listeningViews({t,esc}) {
  function transcript(lines) {
    return lines.map((line,i) => `<p lang="en">${lines.length > 1 ? `<span class="listen-speaker">${i ? "B" : "A"}</span>` : ""}${esc(line)}</p>`).join("");
  }
  function status(phase,available,locked) {
    if (!available) return t("Use the English transcript to answer on this device.","이 기기에서는 영어 대본을 열고 답할 수 있어요.");
    if (phase === "error") return t("Audio couldn’t play. Try again or open the transcript.","오디오를 재생할 수 없어요. 다시 시도하거나 영어 대본을 열어 주세요.");
    if (phase === "loading") return t("Starting audio…","재생 준비 중…");
    if (phase === "playing") return t("Playing","재생 중");
    return locked ? t("Play the audio or read the transcript to choose an answer.","오디오를 듣거나 대본을 열면 답을 고를 수 있어요.") : "";
  }
  const playLabel = (phase,same,slow) => same && ["loading","playing"].includes(phase) ? t("Stop","중지") :
    slow ? t("Play slower","느리게 듣기") : t("Play audio","듣기");
  function controls(a,q,item,player) {
    const src = recordedAudio(item), available = player.canPlay(src), answered = a.answers[a.index] !== undefined;
    const key = a.id + "/" + a.index, state = player.state(), phase = state.key === key ? state.phase : "idle";
    const shown = a.transcriptIndex === a.index || answered;
    const type = q.lines.length === 2 ? t("Two-speaker conversation","두 사람의 대화") : item.form === "listen-word" ? t("Word or expression","단어 또는 표현") : t("Spoken sentence","영어 문장");
    return `<div class="listening-prompt" data-listening-key="${esc(key)}">
      <div class="listening-label"><span class="listen-disc">${icon("headphones",23)}</span><div><h2>${type}</h2>
      <small>${src ? t("Included recording","기본 수록 음원") : t("Device voice","기기 음성")}</small></div></div>
      <div class="listen-toolbar">${[false,true].map(slow => `<button type="button" class="button ${slow ? "subtle" : "primary"} small" data-act="play-prompt" data-speed="${slow ? "slow" : "normal"}" ${available ? "" : "disabled"}>${icon(slow ? "clock" : "audio",16)}<span>${playLabel(phase,Boolean(state.slow) === slow,slow)}</span></button>`).join("")}
      ${answered ? "" : `<button type="button" class="transcript-toggle" data-act="read-prompt" aria-expanded="${shown}" aria-controls="listen-text">${shown ? t("Hide transcript","대본 숨기기") : t("Read transcript","영어 대본 보기")}</button>`}</div>
      <p class="listen-status" role="status">${status(phase,available,!answered && !a.listenVia?.[a.index])}</p>
      ${shown ? `<div class="listen-text" id="listen-text">${transcript(q.lines)}</div>` : '<div id="listen-text" hidden></div>'}</div>`;
  }
  function report(stats,inResults = false) {
    if (!stats.total && inResults) return "";
    const counts = stats.byEar ? `${stats.correctByEar}/${stats.byEar} · ${Math.round(stats.correctByEar/stats.byEar*100)}%` : "—";
    return `<section class="listen-report"><div><span class="minor-heading">${icon("headphones",16)} ${t("Listening practice","듣기 연습")}</span><h2>${t("Accuracy by ear","대본 없이 맞힌 비율")}</h2></div>
      <div class="listen-tally"><strong>${counts}</strong><span>${t(stats.withText + " answered with a transcript","대본을 보고 푼 문제 " + stats.withText + "개")}</span></div>
      ${inResults ? "" : `<a class="button subtle small" href="#listen">${t("Listening lessons","듣기 레슨")}</a>`}</section>`;
  }
  function hub(records,paused) {
    const completed = new Set(records.filter(a => a.kind === "listening-lesson" && Object.hasOwn(listeningLessons,a.sourceId)).map(a => a.sourceId));
    const count = Object.keys(listeningLessons).length;
    const resumedAt = a => a.gradedAt?.at(-1) || a.started;
    const recent = paused.filter(a => Object.hasOwn(listeningLessons,a.sourceId)).sort((a,b) => resumedAt(b) - resumedAt(a))[0];
    const progress = t(completed.size + " of " + count + " lessons completed","레슨 " + count + "개 중 " + completed.size + "개 완료");
    return `<div class="listening-page"><header class="page-heading"><div><h1>${t("Listening room","듣기 연습실")}</h1><p>${t("Listen to everyday conversations and choose what the second speaker means in Korean.","일상 대화를 듣고 두 번째 사람이 한 말과 뜻이 같은 한국어를 고르세요.")}</p></div><a class="button subtle small" href="#phrasebook/recordings">${icon("book",16)}${t("All " + recordedIds.size + " recorded dialogues","수록 대화 " + recordedIds.size + "개 보기")}</a></header>
      <section class="listening-intro"><span class="listen-disc">${icon("headphones",28)}</span><div><h2>${t("Six conversations per lesson","한 레슨에 대화 6개")}</h2>
      <p>${t("Listen to two synthesized voices, from beginner exchanges to advanced replies. Replay at normal or slower speed and open the English transcript whenever you need it.","두 합성 음성으로 초급 대화부터 고급 표현까지 들어 보세요. 원하는 속도로 다시 듣고 필요할 때 영어 대본을 열 수 있어요.")}</p>
      <div class="listen-course"><span>${progress}</span><progress max="${count}" value="${completed.size}" aria-label="${esc(progress)}"></progress>
      ${recent ? `<button type="button" class="button subtle small" data-act="start" data-kind="listening-lesson" data-id="${esc(recent.sourceId)}">${icon("play",13)}${esc(t("Continue · " + listeningLessons[recent.sourceId].title[0],"이어 듣기 · " + listeningLessons[recent.sourceId].title[1]))}</button>` : ""}</div></div></section>
      <div class="listen-shelf">${Object.entries(listeningLessons).map(([topic,lesson]) => {
        const draft = paused.find(a => a.sourceId === topic), last = records.find(a => a.kind === "listening-lesson" && a.sourceId === topic);
        const progress = draft ? t(draft.answers.length + " of " + lesson.ids.length + " answered",lesson.ids.length + "개 중 " + draft.answers.length + "개 완료") : last ? t("Last score " + last.answers.filter(x=>x===0).length + " / " + lesson.ids.length,"최근 점수 " + last.answers.filter(x=>x===0).length + " / " + lesson.ids.length) : "";
        return `<section class="listening-lesson"><h2>${esc(t(...lesson.title))}</h2><p>${t(...lessonNotes[topic])}</p>
        <div>${progress ? `<small>${esc(progress)}</small>` : ""}<button type="button" class="button subtle small" data-act="start" data-kind="listening-lesson" data-id="${topic}">${icon("play",13)}${draft ? t("Resume lesson","이어서 듣기") : last ? t("Practice again","다시 풀기") : t("Start lesson","레슨 시작")}</button></div></section>`;
      }).join("")}</div>
      <section class="listen-custom"><div><h2>${t("Build a listening set","내 듣기 세트 만들기")}</h2><p>${t("Choose topics and levels, or listen to your own bookmarks and mistakes with your device’s English voice.","주제와 레벨을 선택하거나 내 북마크와 오답을 기기의 영어 음성으로 연습해 보세요.")}</p></div><a class="button primary small" href="#practice/listening">${t("Choose my set","세트 설정")}</a></section></div>`;
  }
  return {controls,hub,report,transcript,status,playLabel};
}

export { listeningViews };
