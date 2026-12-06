/*
 * Umami analytics loader.
 *
 * Usage: <script defer src="/vp-init.js" data-website-id="..."></script>
 *
 * While we move from the old Umami server to our own, every page reports to
 * both. Each tracker sends its own pageviews and data-umami-event clicks, but
 * only the first one to load can own window.umami, so custom events from
 * umami.track() would reach just one server. This file loads both trackers,
 * keeps a handle to each, and makes window.umami send to all of them.
 *
 * Named vp-init.js on purpose: ad blockers (EasyPrivacy, AdGuard) block any
 * file called umami.js, so keep the words umami, analytics and stats out of
 * this file's name.
 *
 * To finish the move, delete the old server from TRACKERS.
 */
(function () {
    var TRACKERS = [
        // Old server. Listed first because the session recorder on /app/
        // reports there and reads its session from window.umami.getSession().
        'https://reactive-analytics.up.railway.app/script.js',
        // Our own server (renamed script and endpoint, so ad blockers miss it).
        'https://stats.konsu.dev/p.js'
    ];
    // If a tracker never loads (blocked or offline), stop waiting for it.
    var GIVE_UP_MS = 10000;

    var self = document.currentScript;
    var websiteId = self && self.getAttribute('data-website-id');
    if (!websiteId || window.umami) return;

    var apis = [];
    var pending = TRACKERS.length;
    var published = false;

    function each(method, args) {
        var results = [];
        for (var i = 0; i < apis.length; i++) {
            var api = apis[i];
            if (!api || typeof api[method] !== 'function') continue;
            try {
                results.push(Promise.resolve(api[method].apply(api, args)).catch(function () { }));
            } catch (e) { /* One tracker failing must not stop the other. */ }
        }
        return Promise.all(results).then(function (all) { return all[0]; });
    }

    function first(method) {
        for (var i = 0; i < apis.length; i++) {
            if (apis[i] && typeof apis[i][method] === 'function') return apis[i];
        }
        return null;
    }

    function publish() {
        if (published) return;
        published = true;
        window.umami = {
            track: function () { return each('track', arguments); },
            identify: function () { return each('identify', arguments); },
            getSession: function () {
                var api = first('getSession');
                return api ? api.getSession() : undefined;
            }
        };
    }

    function settle() {
        pending -= 1;
        if (pending === 0) publish();
    }

    TRACKERS.forEach(function (src, index) {
        var script = document.createElement('script');
        script.async = true;
        script.src = src;
        script.setAttribute('data-website-id', websiteId);
        script.onload = function () {
            // The load event fires right after the tracker runs, before any
            // other script, so window.umami here is this tracker's own API.
            // Clear it so the next tracker registers itself too.
            if (!published && window.umami) {
                apis[index] = window.umami;
                window.umami = undefined;
            }
            settle();
        };
        script.onerror = settle;
        document.head.appendChild(script);
    });

    setTimeout(publish, GIVE_UP_MS);
})();
