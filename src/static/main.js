const copyButton = document.querySelector("[data-copy-route]");

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    const route = copyButton.dataset.copyRoute;
    if (!route) return;

    try {
      await navigator.clipboard.writeText(route);
      copyButton.textContent = "路线已复制";
      window.setTimeout(() => {
        copyButton.textContent = "复制完整路线";
      }, 1800);
      if (typeof window.gtag === "function") {
        window.gtag("event", "copy_route", {
          route_name: "five-province-ten-days"
        });
      }
    } catch {
      copyButton.textContent = "复制失败，请手动选择";
    }
  });
}

document.querySelectorAll('a[href^="http"]').forEach((link) => {
  link.addEventListener("click", () => {
    if (typeof window.gtag === "function") {
      window.gtag("event", "outbound_click", {
        link_url: link.href,
        link_text: link.textContent.trim()
      });
    }
  });
});
