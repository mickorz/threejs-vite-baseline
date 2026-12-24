// http で開いた時は https へ移す（http のままだと「文字で写す」が使えない）
if (location.protocol === 'http:' && /\.kumao\.app$/.test(location.hostname)) location.replace('https:' + location.href.slice(5))
// 動かせない時に、何も出ないままにしない。main.ts が読めない・途中で止まった時に、案内を出す（古いブラウザでも読める書き方で）
function bootFailed() { setTimeout(function () { var t = document.getElementById('bootFail'); if (t && !document.body.classList.contains('ready')) document.body.innerHTML = t.innerHTML }, 1500) }
addEventListener('error', bootFailed, true); addEventListener('unhandledrejection', bootFailed)
// エラーも出ないまま動かない時（古いブラウザ、止まった通信）のため、読み終わった後と40秒後にも見る
addEventListener('load', bootFailed); setTimeout(bootFailed, 40000)
