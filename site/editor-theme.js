const themeSwitch = document.querySelector('.theme-switch');
const buttons = [...themeSwitch.querySelectorAll('button')];
const screenshots = [...document.querySelectorAll('.screenshot')];

buttons.forEach((button, activeIndex) => {
  button.addEventListener('click', () => {
    buttons.forEach((themeButton, index) => {
      const active = index === activeIndex;
      themeButton.setAttribute('aria-pressed', String(active));
      screenshots[index].hidden = !active;
    });
  });
});

themeSwitch.hidden = false;
