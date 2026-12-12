// Google Analytics 4: page views (+ enhanced measurement: scrolls, outbound clicks, .docx downloads)
// and custom video events for the self-hosted <video data-video-title> players:
//   video_start, video_progress (25/50/75 %), video_complete — each with video_title and video_percent.
// Rendered only when GA_ID is set.
export const GA_ID = "G-6HT8YTNY11";

const videoTracking = `
(function () {
  function bind(v) {
    if (v.__gaBound) return; v.__gaBound = true;
    var title = v.getAttribute('data-video-title') || v.currentSrc;
    var sent = {};
    function send(name, pct) {
      if (sent[name + pct]) return; sent[name + pct] = true;
      gtag('event', name, {video_title: title, video_percent: pct, video_provider: 'self-hosted', page_language: document.documentElement.lang});
    }
    v.addEventListener('play', function () { send('video_start', 0); });
    v.addEventListener('timeupdate', function () {
      if (!v.duration) return;
      var p = v.currentTime / v.duration * 100;
      [25, 50, 75].forEach(function (m) { if (p >= m) send('video_progress', m); });
    });
    v.addEventListener('ended', function () { send('video_complete', 100); });
  }
  function scan() { document.querySelectorAll('video[data-video-title]').forEach(bind); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan); else scan();
})();`;

export default function Analytics() {
    if (!GA_ID) return null;
    return (
        <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}/>
            <script
                dangerouslySetInnerHTML={{
                    __html:
                        `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}` +
                        `gtag('js',new Date());gtag('config','${GA_ID}');` + videoTracking,
                }}
            />
        </>
    );
}
