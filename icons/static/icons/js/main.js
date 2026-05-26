let cards = document.querySelectorAll('.card.pointer');
let cardTextBtns = document.querySelectorAll('.card .card-text');
let faPreviewWrapper = document.querySelector('#preview-wrapper');
const animationsBtn = document.querySelectorAll('.animation-items .btn');
const rotationButtons = document.querySelectorAll('.rotation-items button');
let modalTabs = document.querySelectorAll('.modal .nav-tabs .nav-link');
let displayCode = document.querySelector('#display-code');

cards.forEach(item => {
    item.addEventListener('click', (e) => {
        let faClassName = e.currentTarget.querySelector('.card-text').dataset.facssclass;
        
        let iTagText = `<i class="${faClassName} fa-6x" id="preview"></i>`;
        faPreviewWrapper.insertAdjacentHTML("afterbegin", iTagText);
        
        // let iTagPreviewWrapper = document.querySelector('#preview-wrapper');

        // Click functionality of tabs placed inside the modal
        for (let tab of modalTabs) {
            if (tab.classList.contains('active')) {
                displayCode.innerText = faPreviewWrapper.innerHTML;
                console.log(faPreviewWrapper.innerHTML);
            }
            tab.addEventListener('click', e => {
                e.preventDefault();
                if (!tab.classList.contains('active')) {
                    for (let tab2 of modalTabs) {
                        if (tab2 != tab) {
                            if (tab2.classList.contains('active')) {
                                tab2.classList.remove('active');
                                tab2.setAttribute('aria-current', 'false');
                            }
                        }
                    }
                    tab.classList.add('active');
                    tab.setAttribute('aria-current', 'true');
                    
                    if (tab.innerText == 'CSS class') {
                        displayCode.innerText = faPreviewWrapper.firstChild.className;
                    } else {
                        displayCode.innerText = faPreviewWrapper.innerHTML;
                    }
                }
            });
        }

        // Update #display-code dialog when clicking fa-style buttons
        for (let btn of [...animationsBtn, ...rotationButtons]) {
            btn.addEventListener('click', e => {
                for (let tab2 of modalTabs) {
                    if (tab2.classList.contains('active')) {
                        if (tab2.innerText == 'HTML') {
                            console.log(tab2.innerText);
                            displayCode.innerText = faPreviewWrapper.innerHTML;
                        } else {
                            displayCode.innerText = faPreviewWrapper.firstChild.className;
                        }
                    }
                }
            })
        }

        displayCode.addEventListener('click', e => {
            e.preventDefault();
            navigator.clipboard.writeText(displayCode.innerText);
            let copiedMessage = document.querySelector('span.d-none');
            copiedMessage.classList.replace('d-none', 'd-block');
            let msgTimeout = setTimeout(() => {
                copiedMessage.classList.replace('d-block', 'd-none');
            }, 3000);
        })
    })
});

// Behaviors requested while closing modal
const modalBtnClose =  document.querySelector('.btn-close');
modalBtnClose.addEventListener('click', (e) => {
    faPreviewWrapper.innerHTML = '';
    for (let btn of animationsBtn) {
        if (btn.classList.contains('active')) {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        }
    }
    
    for (let btn of rotationButtons) {
        if (btn.classList.contains('active')) {
            btn.classList.remove('active');
            btn.setAttribute('aria-pressed', 'false');
        }
    }
    
    displayCode.innerHTML = '';

    for (let tab of modalTabs) {
        if (tab.innerText != 'HTML') {
            tab.classList.remove('active');
            tab.setAttribute('aria-current', 'false');
        } else {
            tab.classList.add('active');
            tab.setAttribute('aria-current', 'true');
        }
    }
})

animationsBtn.forEach((btn) => {
    btn.addEventListener('click', (e) => {
        let faCssClassName = e.currentTarget.dataset.animeCss;
        let iTagPreview = document.querySelector('#preview');

        for (let btn2 of animationsBtn) {
            if (btn != btn2) {
                if (btn2.classList.contains('active')) {
                    let faCssClassName2 = btn2.dataset.animeCss;
                    if (faCssClassName2.split(' ').length > 1) {
                        faCssClassName2 = faCssClassName2.split(' ');
                        for (className_ of faCssClassName2) {
                            iTagPreview.classList.remove(className_);
                        }
                    } else {
                        iTagPreview.classList.remove(faCssClassName2);
                    }
                    btn2.classList.remove('active');
                    btn2.setAttribute('aria-pressed', 'false');
                }
            }
        }

        if (faCssClassName.split(' ').length == 1) {
            iTagPreview.classList.toggle(faCssClassName);
        } else {
            faCssClassName = faCssClassName.split(' ');
            for (className_ of faCssClassName) {
                iTagPreview.classList.toggle(className_);
            }
        }

        for (let btn3 of rotationButtons) {
            if (btn3.classList.contains('active')) {
                let rotation = btn3.dataset.rotation;
                if (iTagPreview.className.includes(rotation)) {
                    iTagPreview.className = iTagPreview.className.replace(rotation, '');
                    btn3.classList.remove('active');
                    btn3.setAttribute('aria-pressed', 'false');
                }
            }
        }
    });
});

for (let btn of rotationButtons) {
    btn.addEventListener('click', e => {
        let faCssClassName = btn.dataset.rotation;
        let iTagPreview = document.querySelector('#preview');
        
        for (let btn2 of animationsBtn) {
            if (btn2.classList.contains('active')) {
                let animation = btn2.dataset.animeCss;
                if (iTagPreview.className.includes(animation)) {
                    iTagPreview.className = iTagPreview.className.replace(animation, '');
                    btn2.classList.remove('active');
                    btn2.setAttribute('aria-pressed', 'false');
                }
            }
        }

        iTagPreview.classList.toggle(faCssClassName);

        for (let btn2 of rotationButtons) {
            if (btn != btn2 && btn2.classList.contains('active')) {
                btn2.classList.remove('active');
                btn2.setAttribute('aria-pressed', 'false');
                if (iTagPreview.classList.contains(btn2.dataset.rotation)) {
                    iTagPreview.classList.remove(btn2.dataset.rotation);
                }
            }
        }
    });
}

for (let cardBtn of cardTextBtns) {
    cardBtn.addEventListener('click', e => {
        navigator.clipboard.writeText(cardBtn.dataset.facssclass);
        cardBtn.innerText = 'Copied!';
        cardBtn.classList.add('selected-card-text');
        setTimeout(() => {
            cardBtn.innerText = 'Copy CSS';
            cardBtn.classList.remove('selected-card-text');
        }, 3000)
    })
}