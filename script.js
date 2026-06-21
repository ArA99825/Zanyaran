document.addEventListener('DOMContentLoaded', () => {
  const accBtns = document.querySelectorAll('.accordion-button');

  accBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const container = btn.parentElement;
      
      // Toggle باز/بسته شدن خود دکمه
      container.classList.toggle('accordion-active');

      // اگر بخواهیم فقط یک بخش باز باشد، بخش‌های دیگر را ببند
      accBtns.forEach(otherBtn => {
        if (otherBtn !== btn) {
          otherBtn.parentElement.classList.remove('accordion-active');
        }
      });
    });
  });
});