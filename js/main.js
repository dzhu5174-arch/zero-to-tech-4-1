import { initNav } from "./nav.js";
import { initCardsAnim } from "./cards.js";
import { initScoreAnim } from "./score.js";

initNav();
initCardsAnim();
initScoreAnim();

// 告诉页面"脚本跑起来了"，兜底逻辑靠它判断
document.documentElement.classList.add("js-ready");
