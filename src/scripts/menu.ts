const OPEN_ATTRIBUTE = 'data-open';

/**
 * Wires up the SP hamburger menu: toggles it with the button and closes it
 * when a link inside is followed or the Escape key is pressed.
 */
export const initMenu = (): void => {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  if (!toggle || !menu) {
    return;
  }

  const setOpen = (isOpen: boolean): void => {
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.toggleAttribute(OPEN_ATTRIBUTE, isOpen);
  };

  toggle.addEventListener('click', () => {
    setOpen(!menu.hasAttribute(OPEN_ATTRIBUTE));
  });

  // ページ内リンクで移動したあともメニューが開いたまま残らないようにする
  menu.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) {
      setOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.hasAttribute(OPEN_ATTRIBUTE)) {
      setOpen(false);
      toggle.focus();
    }
  });
};
