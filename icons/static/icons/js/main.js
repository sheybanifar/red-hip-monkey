let cards = document.querySelectorAll('.card.pointer');
let faPreviewWrapper = document.querySelector('#preview-wrapper');

cards.forEach(item => {
    item.addEventListener('click', (e) => {
        let faClassName = e.currentTarget.querySelector('.card-text').innerText;

        let iTagText = `<i class="fa ${faClassName} fa-6x" id="preview"></i>`;
        faPreviewWrapper.insertAdjacentHTML("afterbegin", iTagText);
    })
});


const modalBtnClose =  document.querySelector('.btn-close');
modalBtnClose.addEventListener('click', (e) => {
    faPreviewWrapper.innerHTML = '';
})

const animationsBtn = document.querySelectorAll('.animation-items .btn');
animationsBtn.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        let faCssClassName = e.currentTarget.dataset.animeCss;
        let iTagPreview = document.querySelector('#preview');

        if (faCssClassName.split(' ').length == 1) {
            iTagPreview.classList.toggle(faCssClassName);
            // console.log(e.currentTarget);
        } else {
            faCssClassName = faCssClassName.split(' ');
            for (className_ of faCssClassName) {
                iTagPreview.classList.toggle(className_);
            }
        }

        for (let btn2 of animationsBtn) {
            if (btn != btn2) {
                if (btn2.classList.contains('active') && btn2.getAttribute('aria-pressed')) {
                    let faCssClassName2 = btn2.dataset.animeCss;
                    if (faCssClassName2.split(' ').length > 1) {
                        faCssClassName = faCssClassName2.split(' ');
                        for (className_ of faCssClassName2) {
                            iTagPreview.className.replace(className_);
                        }
                    } else {
                        iTagPreview.classList.remove(faCssClassName2);
                    }
                    btn2.classList.remove('active');
                    btn2.setAttribute('aria-pressed', 'false');
                }
            }
        }
    })
})