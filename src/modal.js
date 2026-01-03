export function initModal({ modalSelector, triggerSelector, closeSelector, autoOpen = null }) {
    const modal = document.querySelector(modalSelector),
          triggers = document.querySelectorAll(triggerSelector),
          closeBtn = document.querySelector(closeSelector);

    function openModal() {
        modal.classList.add('show');
        modal.classList.remove('hide');
        document.body.style.overflow = 'hidden';
        if (autoOpenTimer) clearTimeout(autoOpenTimer);
    }

    function closeModal() {
        modal.classList.add('hide');
        modal.classList.remove('show');
        document.body.style.overflow = '';
    }

    triggers.forEach(btn => btn.addEventListener('click', openModal));
    closeBtn.addEventListener('click', closeModal);

    modal.addEventListener('click', e => {
        if (e.target === modal) closeModal();
    });

    document.addEventListener('keydown', e => {
        if (e.code === "Escape" && modal.classList.contains('show')) closeModal();
    });

    let autoOpenTimer = null;
    if (autoOpen) {
        autoOpenTimer = setTimeout(openModal, autoOpen);
    }

    function showModalByScroll() {
        if (window.pageYOffset + document.documentElement.clientHeight >= document.documentElement.scrollHeight) {
            openModal();
            window.removeEventListener('scroll', showModalByScroll);
        }
    }
    window.addEventListener('scroll', showModalByScroll);
}
