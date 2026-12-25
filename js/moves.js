/* 02 中ムーブ vs 外ムーブ：4つの流派のスクロール演出
   マップは画面に止まり（CSS の sticky）、右（スマホは下）の文が真ん中に来ると、その流派に切りかわる。
   線はスクロールに合わせて引かれていく（GSAP ScrollTrigger）。GSAP が読めない・動きを減らす設定のときは、全部見せたまま止める */
(() => {
  const story = document.querySelector("#moves .mv-story");
  if (!story) return;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { story.classList.add("static"); return; }
  gsap.registerPlugin(ScrollTrigger);

  const steps = [...story.querySelectorAll(".mv-step")];
  const routes = ["route-gachi", "route-valk", "route-third", "route-outer"].map(id => document.getElementById(id));
  const rings = [...story.querySelectorAll(".ring")];
  const marks = [...story.querySelectorAll(".mark")];
  const scale = story.querySelector(".mv-scale");

  function setStep(i) {
    steps.forEach((s, k) => s.classList.toggle("now", k === i));
    routes.forEach((r, k) => r.classList.toggle("now", k === i));
    // 円は、その流派の段階までちぢめて見せる。今の円だけ点線
    rings.forEach((r, k) => { r.classList.toggle("on", k <= i); r.classList.toggle("now", k === i); });
    marks.forEach((m, k) => m.classList.toggle("on", k === i));
    scale.style.setProperty("--at", i);
  }

  // スマホはマップが画面の上半分にあるので、文が下半分に入ったところで切りかえる
  const sp = matchMedia("(max-width: 900px)").matches;
  steps.forEach((step, i) => {
    ScrollTrigger.create({ trigger: step, start: sp ? "top 85%" : "top 60%",
      // 入ったら自分に、上へ戻ったら1つ前に。End キーなどで一気に飛んでも、最後に通った流派で止まる
      onEnter: () => setStep(i), onLeaveBack: () => setStep(Math.max(0, i - 1)) });
    // その流派の文が下から真ん中まで来るあいだに、線が引かれていく
    gsap.fromTo(routes[i], { strokeDashoffset: 1 }, { strokeDashoffset: 0, ease: "none",
      scrollTrigger: { trigger: step, start: sp ? "top 100%" : "top 85%", end: sp ? "center 75%" : "center 50%", scrub: true } });
  });
  setStep(0);
})();
