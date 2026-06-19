#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Squad 战术小队 — 屏幕中心准星叠加层（Windows）。

准星为无底边三角（∧ 形开口朝下）：顶点在屏幕正中，不画底边；
可用 triangle_offset_y 将顶点相对屏幕中心上下微调。

背景色键默认洋红 #FF00FF（见 transparent_chroma）；请勿把准星颜色设成与色键相同。

操作（可在 crosshair_config.json 里改成其它虚拟键码）：
  默认 F8：显示 / 隐藏
  默认 F9：轮换预设颜色
  Alt + F10：退出程序（无窗口边框时用于正常关闭）

依赖：Python 3.8+（自带 tkinter）。以管理员运行一般不必需。

请先自行确认私服 / 正版与反作弊条款是否允许使用屏幕叠加工具；使用风险自负。
"""

from __future__ import annotations

import ctypes
import json
import os
import sys
import threading
import time
import tkinter as tk


SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
CONFIG_PATH = os.path.join(SCRIPT_DIR, "crosshair_config.json")

GWL_EXSTYLE = -20
WS_EX_LAYERED = 0x00080000
WS_EX_TRANSPARENT = 0x00000020

LWA_COLORKEY = 0x00000001


def _rgb_hex_to_colorref(hex_color: str) -> int:
    h = hex_color.lstrip("#")
    if len(h) != 6:
        raise ValueError(hex_color)
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    return r | (g << 8) | (b << 16)


def _toplevel_hwnd(widget: tk.Misc) -> int:
    """Tk 子窗口的 winfo_id 不是带透明色的顶层 HWND，需追溯到根窗口。"""
    user32 = ctypes.windll.user32
    GA_ROOT = 2
    hwnd = int(widget.winfo_id())
    return int(user32.GetAncestor(hwnd, GA_ROOT))

# Virtual-key codes (MS docs): F8 / F9 / F10 / Alt
VK_NAMES = {"F8": 0x77, "F9": 0x78, "F10": 0x79}
VK_MENU = 0x12


def _merge_defaults(raw: dict) -> dict:
    base = {
        "visible_on_start": True,
        "crosshair_color": "#00FFAA",
        "line_width": 2,
        "triangle_size": 5,
        "triangle_height": None,
        "triangle_base_half": None,
        "triangle_offset_y": 0,
        "transparent_chroma": "#FF00FF",
        "preset_colors": ["#00FFAA", "#FFFFFF", "#FF4444", "#FFFF00"],
        "toggle_key_vk": VK_NAMES["F8"],
        "cycle_color_key_vk": VK_NAMES["F9"],
    }
    base.update(raw or {})
    sz = base["triangle_size"]
    if base["triangle_height"] is None:
        base["triangle_height"] = sz
    if base["triangle_base_half"] is None:
        base["triangle_base_half"] = sz
    return base


def load_config() -> dict:
    try:
        with open(CONFIG_PATH, "r", encoding="utf-8") as f:
            return _merge_defaults(json.load(f))
    except FileNotFoundError:
        return _merge_defaults({})
    except json.JSONDecodeError as e:
        print(f"配置文件 JSON 有误: {e}", file=sys.stderr)
        return _merge_defaults({})


def apply_click_through_colorkey(hwnd: int, chroma_hex: str) -> None:
    """在 Tk 色键基础上，只对顶层 HWND 补齐 WS_EX_LAYERED + 穿透，并强行指定 color key。"""
    user32 = ctypes.windll.user32
    ex = user32.GetWindowLongW(hwnd, GWL_EXSTYLE)
    user32.SetWindowLongW(
        hwnd, GWL_EXSTYLE, ex | WS_EX_LAYERED | WS_EX_TRANSPARENT
    )
    ck = _rgb_hex_to_colorref(chroma_hex)
    user32.SetLayeredWindowAttributes(hwnd, ck, 0, LWA_COLORKEY)


class CrosshairOverlay:
    def __init__(self, cfg: dict) -> None:
        self.cfg = cfg
        self._visible = bool(cfg["visible_on_start"])
        presets = list(cfg.get("preset_colors") or ["#00FFAA"])
        cc = cfg["crosshair_color"]
        if cc not in presets:
            presets.insert(0, cc)
        self.cfg["preset_colors"] = presets
        self._color_index = presets.index(cc)

        self.root = tk.Tk()
        self.root.title("SquadCrosshair")
        self.root.overrideredirect(True)
        self.root.attributes("-topmost", True)
        chroma = cfg["transparent_chroma"]
        try:
            self.root.attributes("-transparentcolor", chroma)
        except tk.TclError:
            chroma = "#FF00FF"
            cfg["transparent_chroma"] = chroma
            self.root.attributes("-transparentcolor", chroma)
        self._chroma = chroma

        sw = self.root.winfo_screenwidth()
        sh = self.root.winfo_screenheight()
        self.root.geometry(f"{sw}x{sh}+0+0")

        self.canvas = tk.Canvas(
            self.root,
            width=sw,
            height=sh,
            highlightthickness=0,
            bd=0,
            bg=chroma,
        )
        self.canvas.pack(fill=tk.BOTH, expand=True)

        self._item_ids: list[int] = []
        self.root.after_idle(self._draw)

        self._toggle_vk = int(cfg["toggle_key_vk"])
        self._cycle_vk = int(cfg["cycle_color_key_vk"])

        self._hk_stop = threading.Event()

        self.root.after(150, self._apply_pass_through_once)
        self.root.after(500, self._apply_pass_through_once)
        self.root.protocol("WM_DELETE_WINDOW", self._on_close)

    def _hwnd(self) -> int:
        return _toplevel_hwnd(self.root)

    def _apply_pass_through_once(self) -> None:
        try:
            self.root.update_idletasks()
            apply_click_through_colorkey(self._hwnd(), self._chroma)
        except Exception:
            pass

    def _clear_items(self) -> None:
        for i in self._item_ids:
            try:
                self.canvas.delete(i)
            except tk.TclError:
                pass
        self._item_ids.clear()

    def _current_color(self) -> str:
        presets = self.cfg.get("preset_colors") or [self.cfg["crosshair_color"]]
        if not presets:
            return self.cfg["crosshair_color"]
        self._color_index %= len(presets)
        return presets[self._color_index]

    def _draw(self) -> None:
        self._clear_items()
        if not self._visible:
            return

        cw = self.canvas.winfo_width()
        ch = self.canvas.winfo_height()
        if cw <= 4 or ch <= 4:
            cw, ch = (
                self.root.winfo_screenwidth(),
                self.root.winfo_screenheight(),
            )
        cx, cy = cw // 2, ch // 2

        lw = max(1, int(self.cfg["line_width"]))
        bh = max(2, int(self.cfg["triangle_base_half"]))
        th = max(2, int(self.cfg["triangle_height"]))
        oy = int(self.cfg.get("triangle_offset_y", 0))
        color = self._current_color()

        # 顶点在屏幕中心（可纵向偏移），开口朝下，不画底边：仅两条腰
        ax, ay = cx, cy + oy
        lx, ly = ax - bh, ay + th
        rx, ry = ax + bh, ay + th
        for x1, y1, x2, y2 in ((ax, ay, lx, ly), (ax, ay, rx, ry)):
            self._item_ids.append(
                self.canvas.create_line(
                    x1,
                    y1,
                    x2,
                    y2,
                    fill=color,
                    width=lw,
                    capstyle=tk.ROUND,
                    joinstyle=tk.ROUND,
                )
            )

    def toggle_visible(self) -> None:
        self._visible = not self._visible
        self._draw()

    def cycle_color(self) -> None:
        presets = self.cfg.get("preset_colors")
        if not presets or len(presets) < 2:
            return
        self._color_index = (self._color_index + 1) % len(presets)
        self._draw()

    def _poll_keys(self) -> None:
        user32 = ctypes.windll.user32
        VK_F10 = VK_NAMES["F10"]
        prev_t = False
        prev_c = False
        prev_f10 = False
        while not self._hk_stop.is_set():
            alt_down = bool(user32.GetAsyncKeyState(VK_MENU) & 0x8000)
            f10_down = bool(user32.GetAsyncKeyState(VK_F10) & 0x8000)
            if alt_down and f10_down and not prev_f10:
                self.root.after(0, self._on_close)
                time.sleep(0.2)

            t_down = bool(user32.GetAsyncKeyState(self._toggle_vk) & 0x8000)
            c_down = bool(user32.GetAsyncKeyState(self._cycle_vk) & 0x8000)
            if t_down and not prev_t:
                self.root.after(0, self.toggle_visible)
            if c_down and not prev_c:
                self.root.after(0, self.cycle_color)
            prev_t, prev_c, prev_f10 = t_down, c_down, f10_down
            time.sleep(0.03)

    def run(self) -> None:
        t = threading.Thread(target=self._poll_keys, daemon=True)
        t.start()
        self.root.mainloop()

    def _on_close(self) -> None:
        self._hk_stop.set()
        self.root.destroy()


def main() -> None:
    if sys.platform != "win32":
        print("本脚本仅支持 Windows。", file=sys.stderr)
        sys.exit(1)
    cfg = load_config()
    CrosshairOverlay(cfg).run()


if __name__ == "__main__":
    main()
