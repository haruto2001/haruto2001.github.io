export function createLocaleStore(context) {
  let dictionary = {};

  function readPath(source, path) {
    return path.split(".").reduce((current, key) => current?.[key], source);
  }

  function getValue(path, fallback = "") {
    const value = readPath(dictionary, path);
    return typeof value === "string" ? value : fallback;
  }

  function applyLocale() {
    context.elements.localeTextElements.forEach((element) => {
      element.textContent = getValue(element.dataset.localeText, element.textContent ?? "");
    });

    context.elements.localeAriaLabelElements.forEach((element) => {
      element.setAttribute(
        "aria-label",
        getValue(
          element.dataset.localeAriaLabel,
          element.getAttribute("aria-label") ?? "",
        ),
      );
    });

    context.elements.localeAltElements.forEach((element) => {
      element.setAttribute(
        "alt",
        getValue(element.dataset.localeAlt, element.getAttribute("alt") ?? ""),
      );
    });
  }

  async function initialize() {
    try {
      const source = context.elements.localeDataElement?.textContent ?? "";
      dictionary = source ? JSON.parse(source) : {};
    } catch (error) {
      console.error(error);
    }

    applyLocale();
  }

  return {
    initialize,
    getValue,
  };
}
