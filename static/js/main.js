/**
 * Build Bright University (BBU) - Main Static JavaScript
 * Sidebar navigation, toast messages and the original alert auto-dismiss.
 */

document.addEventListener('DOMContentLoaded', function () {
    // Fade an element out, then remove it
    function dismiss(el, delay) {
        setTimeout(function () {
            el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            el.style.opacity = '0';
            el.style.transform = 'translateY(-6px)';
            setTimeout(function () { el.remove(); }, 500);
        }, delay);
    }

    // Original behaviour: auto-dismiss Bootstrap alerts after 5 seconds
    document.querySelectorAll('.alert.alert-dismissible').forEach(function (alert) {
        dismiss(alert, 5000);
    });

    // Toast messages: auto-dismiss after 6s, or immediately via the close button
    document.querySelectorAll('.toast-item').forEach(function (toast) {
        dismiss(toast, 6000);
        var close = toast.querySelector('.toast-close');
        if (close) { close.addEventListener('click', function () { toast.remove(); }); }
    });

    // Off-canvas sidebar on tablet / mobile
    var body = document.body;
    document.querySelectorAll('[data-nav-toggle]').forEach(function (btn) {
        btn.addEventListener('click', function () { body.classList.toggle('nav-open'); });
    });
    document.querySelectorAll('[data-nav-close]').forEach(function (el) {
        el.addEventListener('click', function () { body.classList.remove('nav-open'); });
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') { body.classList.remove('nav-open'); }
    });
});
