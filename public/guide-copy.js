// 使い方ガイドのコードの枠（.g-code）に「コピー」ボタンを足す。クリップボードが使えない環境では何もしない。
// CSP でインラインを禁止しているので外部ファイルにし、defer で読む（本文の表示は待たせない）
(function () {
  if (!navigator.clipboard || !navigator.clipboard.writeText) return;
  document.querySelectorAll(".g-code").forEach(function (box) {
    var button = document.createElement("button");
    var timer;
    button.type = "button";
    button.textContent = "コピー";
    button.addEventListener("click", function () {
      navigator.clipboard.writeText(box.querySelector("pre").textContent).then(
        function () {
          button.textContent = "コピーしました";
        },
        function () {
          button.textContent = "コピーできませんでした";
        }
      );
      clearTimeout(timer);
      timer = setTimeout(function () {
        button.textContent = "コピー";
      }, 2000);
    });
    button.setAttribute("aria-live", "polite");
    box.querySelector(".g-code-bar").appendChild(button);
  });
})();
