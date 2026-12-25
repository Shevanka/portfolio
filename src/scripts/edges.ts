/* Content animates when it crosses these two lines, in px from the top and bottom of the screen.
   The top one sits lower because the sticky nav covers that edge. global.css mirrors it in scroll-margin-top. */
export const topLine = () => Math.round(Math.min(innerHeight * 0.18, 170));
export const bottomLine = () => Math.round(Math.min(innerHeight * 0.12, 110));
