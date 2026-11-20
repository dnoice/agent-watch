/*
 * ============================================================================
 * ✒ Metadata
 *     - Title: Agent Watch Inline Images (dd1 Tools Edition - v1.0)
 *     - File Name: shots.js
 *     - Relative Path: web/shots.js
 *     - Artifact Type: javascript
 *     - Version: 1.0.0
 *     - Date: 11/19/2026
 *     - Update: Thursday, November 19, 2026
 *     - Author: Dennis 'dendogg' Smaltz
 *     - A.I. Acknowledgement: Anthropic - Claude Opus 5.5
 *     - Signature: ︻デ═─── ✦ ✦ ✦ | Aim Twice, Shoot Once!
 *
 * ✒ Changelog:
 *     - 1.0.0 (11/19/2026) [dendogg + Anthropic - Claude Opus 5.5] — First
 *       version: a tool call that involves an image opens it inline in its
 *       own row.
 *
 * ✒ Description:
 *     Gives a feed row whose tool call involves an image (a screenshot read
 *     back, a command that saved one) an Image mark, and opens the image in
 *     the row itself when the row is clicked: sized to the column, then at
 *     full size in the same place, and closed again by a second click or Esc.
 *     The image is fetched only when opened, by the call's id.
 *
 * ✒ Key Features:
 *     - The mark is a button, so the keyboard opens it as well as the mouse
 *     - Clicking the row anywhere but another button opens or closes it
 *     - The image fits the column at up to 60 % of the window's height; a
 *       click on it shows it at full size, scrolling inside the row
 *     - Esc closes it and gives focus back to the mark
 *     - An open image stays open while the feed redraws around it
 *     - An image that cannot be found says so in the row
 *
 * ✒ Usage Instructions:
 *     const shots = createShots();
 *     shots.wire(li, e, `/api/image?session=…&agent=…&use=${e.use}`);
 *
 * ✒ Examples:
 *     shots.wire(li, { img: true, use: 'toolu_1' }, src)   // adds the mark
 *     shots.wire(li, { img: null }, src)                   // leaves the row as it was
 *
 * ✒ Other Important Information:
 *     - Dependencies: core.js; the service's /api/image
 *     - Compatible platforms: current evergreen browsers
 * ----------------------------------------------------------------------------
 */

import { el, icon } from './core.js';

/** Inline images for feed rows. Each open one is kept by its address, so a redraw keeps it open. */
export function createShots() {
  const open = new Map();

  function panelFor(src, btn, close) {
    const img = el('img', { src, alt: 'The image this tool call involves', tabindex: '0', title: 'Click for full size; Esc closes' });
    const panel = el('div', { class: 'ev-shot' }, img);
    img.addEventListener('click', (ev) => {
      ev.stopPropagation?.();
      panel.classList.toggle('is-full');
      img.title = panel.classList.contains('is-full') ? 'Click to fit the column; Esc closes' : 'Click for full size; Esc closes';
    });
    img.addEventListener('error', () => {
      panel.replaceChildren(el('p', { class: 'empty', text: 'No image could be found for this call: the transcript keeps none and the file it names is gone.' }));
    });
    panel.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        close();
        btn.focus?.();
      }
    });
    return panel;
  }

  return {
    /** Adds the Image mark and the click to a feed row whose call involves an image; returns the row. */
    wire(li, e, src) {
      if (!e?.img || !e.use || !src) return li;
      const side = li.querySelector?.('.ev-side') || li;
      const btn = el('button', { type: 'button', class: 'link-btn plain', 'aria-expanded': 'false', title: 'Show the image in this row' }, icon('image'), 'Image');
      const close = () => {
        const p = open.get(src);
        open.delete(src);
        p?.remove();
        btn.setAttribute('aria-expanded', 'false');
      };
      const toggle = () => {
        if (open.has(src)) return close();
        const panel = panelFor(src, btn, close);
        open.set(src, panel);
        li.append(panel);
        btn.setAttribute('aria-expanded', 'true');
        return undefined;
      };
      btn.addEventListener('click', (ev) => {
        ev.stopPropagation?.();
        toggle();
      });
      btn.addEventListener('keydown', (ev) => {
        if (ev.key === 'Escape' && open.has(src)) close();
      });
      side.append(btn);
      li.classList.add('has-shot');
      li.addEventListener('click', (ev) => {
        // Another button in the row (Investigate) does its own thing.
        if (ev.target?.closest?.('button, a, img')) return;
        toggle();
      });
      // Open before this redraw: the same panel goes back in its row.
      const kept = open.get(src);
      if (kept) {
        li.append(kept);
        btn.setAttribute('aria-expanded', 'true');
      }
      return li;
    },
  };
}
