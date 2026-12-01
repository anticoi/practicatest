/**
 * Inyección automática del token CSRF en todas las peticiones AJAX/fetch.
 * Lee el token de <meta name="csrf-token" content="..."> y lo añade como
 * cabecera 'X-CSRF-TOKEN' tanto en jQuery (si está disponible más adelante)
 * como en window.fetch.
 *
 * Cargar este script en el <head> de los templates, antes de jQuery.
 */
(function () {
    var csrfToken = document.querySelector('meta[name="csrf-token"]')?.getAttribute('content');
    if (!csrfToken) return;

    // window.fetch (disponible siempre)
    var _fetch = window.fetch;
    if (typeof _fetch === 'function') {
        window.fetch = function (url, opts) {
            opts = opts || {};
            opts.headers = opts.headers instanceof Headers ? opts.headers : new Headers(opts.headers || {});
            if (!opts.headers.has('X-CSRF-TOKEN')) {
                opts.headers.set('X-CSRF-TOKEN', csrfToken);
            }
            return _fetch.call(this, url, opts);
        };
    }

    // jQuery: puede no estar cargado aún. Reintenta hasta 5s.
    function setupJQuery() {
        if (typeof window.jQuery !== 'undefined') {
            window.jQuery.ajaxSetup({ headers: { 'X-CSRF-TOKEN': csrfToken } });
            return true;
        }
        return false;
    }
    if (!setupJQuery()) {
        var attempts = 0;
        var iv = setInterval(function () {
            if (setupJQuery() || ++attempts > 50) clearInterval(iv);
        }, 100);
    }

    // Exponer por si algún script lo necesita
    window.CSRF_TOKEN = csrfToken;
})();
