function syncColorSchemeMeta(val: string) {
  let meta = document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "color-scheme";
    document.head.appendChild(meta);
  }
  meta.content = val === "dark" ? "dark" : "light";
}

export function useColorMode() {
  const mode = useState<string>("color-mode", () => "light");

  if (import.meta.client) {
    const stored = localStorage.getItem("ns-theme");
    if (stored === "dark" || stored === "light") {
      mode.value = stored;
    } else if (window.matchMedia("(prefers-color-scheme: dark)").matches) {
      mode.value = "dark";
    }
    document.documentElement.setAttribute("data-theme", mode.value);
    syncColorSchemeMeta(mode.value);

    watch(mode, (val) => {
      document.documentElement.setAttribute("data-theme", val);
      syncColorSchemeMeta(val);
      localStorage.setItem("ns-theme", val);
    });
  }

  return computed({
    get: () => mode.value,
    set: (val: string) => {
      mode.value = val;
    },
  });
}
