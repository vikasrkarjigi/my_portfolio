/* Opens the chat or the command palette from anywhere without prop drilling. */

export const openChat = (question?: string) =>
  window.dispatchEvent(new CustomEvent("open-chat", { detail: question }));

export const openPalette = () => window.dispatchEvent(new Event("open-palette"));
