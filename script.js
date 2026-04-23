document.addEventListener('DOMContentLoaded', () => {

    const burgerMenu = document.getElementById('burger-menu');
    const navMenu = document.querySelector('.nav-menu');

    if (burgerMenu) {
        burgerMenu.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }


    const modal = document.getElementById('appointmentModal');
    const closeBtn = document.querySelectorAll('.close-mod-btn');
    const bookButtons = document.querySelectorAll('.book-btn');
    const targetInput = document.getElementById('target');
    const form = document.getElementById('appointmentForm');

    if (modal && bookButtons.length > 0) {
        bookButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const targetName = e.target.getAttribute('data-target');
                if (targetInput) targetInput.value = targetName;
                modal.classList.add('active');
            });
        });

        closeBtn.forEach(btn => {
            btn.addEventListener('click', () => {
                modal.classList.remove('active');
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Спасибо! Ваша заявка успешно отправлена. Мы свяжемся с вами в ближайшее время.');
                modal.classList.remove('active');
                form.reset();
                if (targetInput) targetInput.value = '';
            });
        }
    }


    const clinicInfoModal = document.getElementById('clinicInfoModal');
    const closeInfoBtns = document.querySelectorAll('.close-info-btn');
    const infoBtns = document.querySelectorAll('.info-btn');
    const infoTitle = document.getElementById('info-clinic-title');
    const imagesContainer = document.getElementById('clinic-images-container');
    const reviewsContainer = document.getElementById('clinic-reviews-container');

    const clinicsDB = {
        "MedCenter Bishkek": {
            images: [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Айгерим С.", text: "Отличная клиника, вежливый персонал и современные кабинеты. Лечение прошло безболезненно!", rating: "⭐⭐⭐⭐⭐" },
                { name: "Улан К.", text: "Врачи — профессионалы своего дела, но иногда бывают очереди. В целом рекомендую.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "Zdorovie Plus": {
            images: [
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Марат Т.", text: "Отличные цены и уютная атмосфера. Педиатр был очень внимательным к ребенку.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Салима Д.", text: "Хорошая семейная клиника, удобное расположение.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "Neomed Clinic": {
            images: [
                "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Аскар Н.", text: "МРТ сделали очень быстро и качественно. Описание подробное, лечащий врач оценил.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Данияр Б.", text: "Неврологи здесь просто топ, помогли с мигренью. Интерьер очень свежий.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "DentLife - Стоматология": {
            images: [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Эльнура К.", text: "Удалила зуб мудрости без боли вообще! Хирург просто волшебник.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Тимур А.", text: "Хорошее оборудование, чисто и аккуратно. Цены выше среднего.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "Женское Здоровье Clinic": {
            images: [
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Гульзана М.", text: "Вела свою беременность здесь. Врачи очень заботливые, чувствовала себя в безопасности.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Салтанат О.", text: "В клинике очень уютно, современный УЗИ аппарат.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "MedExpert Lab": {
            images: [
                "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Кубат С.", text: "Анализы приходят день в день на почту. Очень удобно.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Зарина Б.", text: "Быстрая сдача крови. Медсестры делают забор аккуратно.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "Эмирмед": {
            images: [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Батыр А.", text: "Привезли с травмой ночью. Приняли сразу, сделали рентген, наложили гипс. Огромное спасибо!", rating: "⭐⭐⭐⭐⭐" },
                { name: "Нургуль Е.", text: "Стационар на высшем уровне, как в отеле. Кормят вкусно.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "Alatoo Medical": {
            images: [
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Дауд М.", text: "Отлично всё объясняют, ничего лишнего не назначают. Хорошая клиника.", rating: "⭐⭐⭐⭐" },
                { name: "Камилла Р.", text: "Чисто, быстро, без нервотрепки. Терапевт очень грамотный.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "Аманат": {
            images: [
                "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Асель", text: "Специализируются на детях — это видно! Много игрушек, врачи не пугают детей белыми халатами.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Максат Д.", text: "Невролог помог ребенку с тиками. Отличные специалисты.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "Vision Center": {
            images: [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Рустам В.", text: "Сделал лазерную коррекцию, зрение 100%! Всё прошло за 15 минут, чудо!", rating: "⭐⭐⭐⭐⭐" },
                { name: "Жанна К.", text: "Очень качественная диагностика и вежливые администраторы.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "Avicenna Medical": {
            images: [
                "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1632833239869-a37e3a5806d2?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Азамат К.", text: "Сдавали анализы всей семьей, результаты пришли быстро. Рекомендую.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Лейла М.", text: "Хорошая клиника с опытными специалистами.", rating: "⭐⭐⭐⭐" }
            ]
        },
        "Nova Clinic": {
            images: [
                "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1581594693702-fbdc51b2763b?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Бегимай С.", text: "Делала чистку лица и пилинг. Косметолог очень аккуратный, кожа сияет!", rating: "⭐⭐⭐⭐⭐" },
                { name: "Нурия А.", text: "Интерьер потрясающий, как в лучших спа. Процедуры эффективные.", rating: "⭐⭐⭐⭐⭐" }
            ]
        },
        "CardioPlus": {
            images: [
                "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1583324113626-70df0f4deaab?auto=format&fit=crop&w=300&q=80",
                "https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&w=300&q=80"
            ],
            reviews: [
                { name: "Ислам Б.", text: "Проходил холтеровское мониторирование, врачи всё подробно объяснили.", rating: "⭐⭐⭐⭐⭐" },
                { name: "Айнура Т.", text: "Специалисты отличные, но записаться бывает сложно из-за плотного графика.", rating: "⭐⭐⭐⭐" }
            ]
        }
    };

    if (clinicInfoModal && infoBtns.length > 0) {
        infoBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const clinicName = e.target.getAttribute('data-clinic');
                if (infoTitle) infoTitle.textContent = clinicName;


                const db = clinicsDB[clinicName];
                if (db && imagesContainer && reviewsContainer) {
                    imagesContainer.innerHTML = '';
                    db.images.forEach(src => {
                        imagesContainer.innerHTML += `<img src="${src}" alt="Фото ${clinicName}" >`;
                    });

                    reviewsContainer.innerHTML = '';
                    db.reviews.forEach(r => {
                        reviewsContainer.innerHTML += `
                            <div style="background: var(--bg-color); border: 1px solid var(--border-color); padding: 20px; border-radius: 12px; margin-bottom: 12px;">
                                <p style="margin: 0 0 5px 0; color: var(--text-color);"><strong>${r.name}</strong> "${r.text}"</p>
                                <span style="color: #f59e0b; font-size: 1.1em;">${r.rating}</span>
                            </div>
                         `;
                    });
                } else if (imagesContainer && reviewsContainer) {
                    imagesContainer.innerHTML = '<p>Нет фото</p>';
                    reviewsContainer.innerHTML = '<p>Отзывов пока нет.</p>';
                }

                clinicInfoModal.classList.add('active');
            });
        });

        closeInfoBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                clinicInfoModal.classList.remove('active');
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target === clinicInfoModal) {
                clinicInfoModal.classList.remove('active');
            }
        });
    }


    const regModal = document.getElementById('registerModal');
    const registerBtns = document.querySelectorAll('#registerBtn');
    const closeRegBtn = document.querySelectorAll('.close-reg-btn');
    const regForm = document.getElementById('registerForm');

    if (regModal && registerBtns.length > 0) {
        registerBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                regModal.classList.add('active');
            });
        });

        closeRegBtn.forEach(btn => {
            btn.addEventListener('click', () => {
                regModal.classList.remove('active');
            });
        });

        window.addEventListener('click', (e) => {
            if (e.target === regModal) {
                regModal.classList.remove('active');
            }
        });

        if (regForm) {
            regForm.addEventListener('submit', (e) => {
                e.preventDefault();
                alert('Регистрация прошла успешно!');
                regModal.classList.remove('active');
                regForm.reset();
            });
        }
    }


    const clinicSearch = document.getElementById('clinicSearch');
    const clinicsList = document.getElementById('clinics-list');

    if (clinicSearch && clinicsList) {
        clinicSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = clinicsList.querySelectorAll('.card');

            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }


    const drugSearch = document.getElementById('drugSearch');
    const drugsList = document.getElementById('drugs-list');

    if (drugSearch && drugsList) {
        drugSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            const cards = drugsList.querySelectorAll('.card');

            cards.forEach(card => {
                const text = card.textContent.toLowerCase();
                if (text.includes(query)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }


    const specsView = document.getElementById('specializations-view');
    const docsView = document.getElementById('doctors-view');
    const specCards = document.querySelectorAll('.spec-card');
    const doctorCards = document.querySelectorAll('.doctor-card');
    const backBtn = document.getElementById('back-to-specs');
    const catTitle = document.getElementById('current-category-title');

    if (specsView && docsView) {
        specCards.forEach(card => {
            card.addEventListener('click', () => {
                const category = card.dataset.category;
                if (catTitle) catTitle.textContent = `Врачи направления: ${category}`;

                let hasDoctors = false;
                doctorCards.forEach((dc, index) => {
                    if (dc.dataset.category === category) {
                        dc.style.display = 'flex';
                        dc.style.animation = 'none';
                        dc.offsetHeight;
                        dc.style.animation = `fadeUp 0.6s ease forwards ${index * 0.1}s`;
                        hasDoctors = true;
                    } else {
                        dc.style.display = 'none';
                    }
                });

                if (!hasDoctors) {
                    alert('В данном направлении пока нет свободных врачей.');
                    return;
                }

                specsView.style.display = 'none';
                docsView.style.display = 'block';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        });

        if (backBtn) {
            backBtn.addEventListener('click', () => {
                docsView.style.display = 'none';
                specsView.style.display = 'block';
                if (catTitle) catTitle.textContent = '';
                doctorSearch.value = '';
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
        }
    }


    const doctorSearch = document.getElementById('doctorSearch');

    if (doctorSearch && specsView && docsView && doctorCards) {
        doctorSearch.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();

            if (query.trim() !== '') {
                specsView.style.display = 'none';
                docsView.style.display = 'block';
                if (catTitle) catTitle.textContent = 'Результаты поиска';
                if (backBtn) backBtn.style.display = 'none';

                doctorCards.forEach(card => {
                    const text = card.textContent.toLowerCase();
                    if (text.includes(query)) {
                        card.style.display = 'flex';
                        card.style.animation = 'none';
                    } else {
                        card.style.display = 'none';
                    }
                });
            } else {
                specsView.style.display = 'block';
                docsView.style.display = 'none';
                if (backBtn) backBtn.style.display = 'flex';
            }
        });
    }

    const faqItems = document.querySelectorAll('.faq-item');
    if (faqItems.length > 0) {
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.addEventListener('click', () => {

                faqItems.forEach(i => {
                    if (i !== item) {
                        i.classList.remove('active');
                        i.querySelector('.faq-answer').style.maxHeight = null;
                    }
                });


                item.classList.toggle('active');
                const answer = item.querySelector('.faq-answer');
                if (item.classList.contains('active')) {
                    answer.style.maxHeight = answer.scrollHeight + 40 + "px";
                } else {
                    answer.style.maxHeight = null;
                }
            });
        });
    }
});
