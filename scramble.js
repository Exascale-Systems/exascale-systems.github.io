(function () {
    // Cartoon white glove, drawn pointing right then mirrored so it points left at the email.
    var GLOVE_SVG =
        '<svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg" focusable="false">' +
        '<g transform="matrix(-1 0 0 1 64 0)" stroke="#141414" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' +
        '<path fill="#e9e9e9" d="M30 36.5 L36.5 36.5 C40 36.5 40 41.5 36.5 41.5 L30 41.5 Z"/>' +
        '<path fill="#efefef" d="M30 31.5 L39 31.5 C42.5 31.5 42.5 37 39 37 L30 37 Z"/>' +
        '<path fill="#f5f5f5" d="M30 26.5 L41 26.5 C44.5 26.5 44.5 32 41 32 L30 32 Z"/>' +
        '<path fill="#fff" d="M15.5 16 C15.5 12.5 18 10.5 21.5 10.5 L52.5 10.5 C56.5 10.5 58 12.8 58 15.75 C58 18.7 56.5 21 52.5 21 L35 21 C36 26 36 34 34.5 38 C33 41.5 30 42.5 26 42.5 L21.5 42.5 C17.5 42.5 15.5 40 15.5 36 Z"/>' +
        '<path fill="#fff" d="M26.5 21 L41 21 C45 21 45 27.5 41 27.5 L29.5 27.5 C26.5 27.5 24.5 26 24 24"/>' +
        '<path fill="none" stroke-width="1.4" d="M19.5 30.5 Q23 29.8 26.5 30.5 M19.5 34 Q23.5 33.3 27.5 34 M19.5 37.5 Q23 36.8 26.5 37.5"/>' +
        '<path fill="#fff" d="M4.5 8.5 L16.5 12.5 C17.5 12.8 18 13.5 18 14.5 L18 38.5 C18 39.5 17.5 40.2 16.5 40.5 L4.5 44.5 C3 45 2 44 2 42.5 L2 10.5 C2 9 3 8 4.5 8.5 Z"/>' +
        '<path fill="none" stroke-width="1.4" d="M7 11.5 L7 41.5"/>' +
        '</g></svg>';

    function rot13(s) {
        return s.replace(/[a-zA-Z]/g, function (c) {
            var base = c <= 'Z' ? 65 : 97;
            return String.fromCharCode((c.charCodeAt(0) - base + 13) % 26 + base);
        });
    }

    function reveal(link) {
        var decoded = rot13(link.textContent.trim());
        link.textContent = decoded;
        link.setAttribute('href', 'mailto:' + decoded);
        link.removeAttribute('title');
        link.dataset.revealed = 'true';
        var contact = link.closest('.contact');
        if (contact) contact.classList.add('is-revealed');
    }

    document.addEventListener('DOMContentLoaded', function () {
        document.querySelectorAll('.scrambled-email').forEach(function (link) {
            // Keep the email and the pointing hand together on one line.
            var row = document.createElement('span');
            row.className = 'email-row';
            link.parentNode.insertBefore(row, link);
            row.appendChild(link);

            var hint = document.createElement('span');
            hint.className = 'email-hint';
            hint.setAttribute('aria-hidden', 'true');
            hint.innerHTML =
                '<span class="email-hint-bubble">click me if you’re not a robot</span>' +
                '<span class="email-hint-hand">' + GLOVE_SVG + '</span>';
            row.appendChild(hint);

            var contact = link.closest('.contact');
            if (contact) contact.classList.add('has-hint');

            link.addEventListener('click', function (e) {
                // Once decoded it's a plain mailto link; don't ROT13 it back.
                if (link.dataset.revealed) return;
                e.preventDefault();
                reveal(link);
                window.location.href = link.getAttribute('href');
            });

            hint.addEventListener('click', function () {
                if (!link.dataset.revealed) link.click();
            });
        });
    });
})();
