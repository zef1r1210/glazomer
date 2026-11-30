"""Автотест сайта: проходит все режимы на трёх языках и в двух темах, ищет ошибки JavaScript.
Запуск:  pip install playwright && playwright install chromium && python tools/smoke_test.py
"""
import os, sys
from playwright.sync_api import sync_playwright

PAGE = "file://" + os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "index.html"))

def answer(pg, fmt="num"):
    if pg.is_visible("#clickSend"):
        pg.focus("#cv"); pg.keyboard.press("ArrowRight"); pg.keyboard.press("Enter")
    elif fmt == "int":
        x0 = pg.evaluate("S.cur.X0"); pg.fill("#ansLo", str(x0 * .8)); pg.fill("#ansHi", str(x0 * 1.3)); pg.click("#sendBtn2")
    else:
        pg.fill("#ans", str(pg.evaluate("S.cur.X0"))); pg.click("#sendBtn")

def main():
    errors = []
    with sync_playwright() as p:
        b = p.chromium.launch()
        for theme in ["dark", "light"]:
            for lang in ["ru", "ky", "en"]:
                pg = b.new_page(viewport={"width": 400, "height": 860})
                pg.on("pageerror", lambda e: errors.append(f"{theme}/{lang}: {e}"))
                pg.on("dialog", lambda d: d.accept())
                pg.add_init_script(f"localStorage.setItem('glazomer-intro-seen','1');localStorage.setItem('glazomer-lang','{lang}');localStorage.setItem('glazomer-theme','{theme}')")
                pg.goto(PAGE)
                for fmt in ["num", "int"]:
                    pg.click("#homeBtn"); pg.click(".mode[data-mode=learn]")
                    pg.click("label:has(input[value='15'])"); pg.click(f"label:has(input[value={fmt}])"); pg.click("#goBtn")
                    while pg.is_visible("#sTask"):
                        answer(pg, fmt)
                        if pg.is_visible("#retryBox"): answer(pg, fmt)
                        for k in range(pg.locator("#explain li.clickable").count()): pg.locator("#explain li.clickable").nth(k).click()
                        pg.click("#nextBtn")
                pg.click("#homeBtn"); pg.click(".mode[data-mode=contest]"); pg.fill("#nameIn", "Test"); pg.fill("#codeIn", "T")
                pg.click("label:has(input[value='5'])"); pg.click("label:has(input[value=num])"); pg.click("#goBtn")
                for _ in range(5): answer(pg); pg.wait_for_timeout(700)
                share = pg.evaluate("shareText")
                pg.click("#homeBtn"); pg.click(".mode[data-mode=contest]"); pg.click("#teacherBtn"); pg.fill("#teacherIn", share)
                if "forged" in pg.evaluate("JSON.stringify(teacherRows)"): errors.append(f"{theme}/{lang}: honest result flagged as edited")
                pg.close()
        b.close()
    print("\n".join(errors) if errors else "Все режимы прошли без ошибок ✓")
    sys.exit(1 if errors else 0)

if __name__ == "__main__":
    main()
