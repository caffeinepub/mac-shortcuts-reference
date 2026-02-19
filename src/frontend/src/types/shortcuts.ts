export interface Shortcut {
  keys: string[];
  description: string;
}

export interface ShortcutCategory {
  name: string;
  shortcuts: Shortcut[];
}
