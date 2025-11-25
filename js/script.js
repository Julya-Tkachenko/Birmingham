//Burger-menu

const burger = document.querySelector('.burger');
const headerMenu = document.querySelector('.header-menu');

burger.addEventListener('click', () => {
  burger.classList.toggle('active');
  headerMenu.classList.toggle('active');
  document.body.classList.toggle("no-scroll");  // Ось це блокує сторінку
});


// Tabs

const tabsInit = () => {

  const tabsWrapper = document.querySelectorAll(".tabs-wrapper");

  tabsWrapper.forEach((tabBlock) => {

    const tabsNav = tabBlock.querySelectorAll(".tab-btn");
    const tabsContent = tabBlock.querySelectorAll(".tab-content-item");

    tabsNav.forEach((navBtn) => {
      navBtn.addEventListener("click", function() {
        let activeIndex;

        for (let i = 0; i < tabsNav.length; i++) {
          tabsNav[i].classList.remove("active");
          tabsContent[i].classList.remove("active");

          if (this === tabsNav[i]) {
            activeIndex = i;
          }
        }
        this.classList.add("active");
        tabsContent[activeIndex].classList.add("active");
      });
    });
  });
}

tabsInit();


// Need Tabs

const tabsInit2 = () => {
  const needTabsWrapper  = document.querySelectorAll(".need-tabs-wrapper");

  needTabsWrapper.forEach((tabBlock) => {
    
    const needTabsNav = tabBlock.querySelectorAll(".tab-btn");
    const needTabsContent = tabBlock.querySelectorAll(".need-tab-content-item");



    needTabsNav.forEach((navBtn) => {
      navBtn.addEventListener("click", function() {
        let activeIndex;

        for (let i = 0; i < needTabsNav.length; i++) {
          needTabsNav[i].classList.remove("active");
          needTabsContent[i].classList.remove("active");

          if(this === needTabsNav[i]){
            activeIndex = i;
          }
        }

        this.classList.add("active");
        needTabsContent[activeIndex].classList.add("active");
      });
    });

    // --- Кнопки сум ---
   const amountBtns = tabBlock.querySelectorAll(".need-content-btn");

   amountBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();

      const parent = btn.closest(".need-tab-content-item");
      const input = parent.querySelector(".need-input-text");
      const donateBtn = parent.querySelector(".need-us-btn");

      // Прибрати active з усіх сум в цьому табі

      parent.querySelectorAll(".need-content-btn").forEach(b => {
        b.classList.remove("active");
      });

       // Додати active обраній сумі

      btn.classList.add("active");

      // Взяти число з тексту кнопки

      const value = btn.textContent;

        // Записати в інпут

        input.value = value;

        // Оновити текст кнопки Donate

        if (donateBtn) {
          donateBtn.textContent = `Donate ${value} Monthly`;
        }
    });
   });
  });
}

tabsInit2();

////Accordion

const accordPart = document.querySelectorAll(".freq-part");
const accordTitle = document.querySelectorAll(".freq-part-title");

function closeItems() {
  accordPart.forEach((accPart) => {
    accPart.classList.remove("open");
  });
}

accordTitle.forEach((accTitle) => {
  accTitle.addEventListener("click", function() {
    const accordParent = this.parentNode;

    if (accordParent.classList.contains("open")) {
      accordParent.classList.remove("open");
    } else {
      closeItems();
      accordParent.classList.add("open");
    }
  });
});


// ///Section-modal


const btnOpenModals = document.querySelectorAll(".ser-btn");
const modalWindow = document.querySelector(".section-modal");
const btnCloseModal = document.querySelector(".close-modal");


btnOpenModals.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    modalWindow.classList.remove("modal-hidden");
  });
});

btnCloseModal.addEventListener("click", () => {
  modalWindow.classList.add("modal-hidden");
});

document.addEventListener("keydown", function(event) {
  if (event.key == "Escape" && !modalWindow.classList.contains("modal-hidden")) {
    modalWindow.classList.add("modal-hidden");
  }
});
