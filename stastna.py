Aleš = 0
Alešová = 0
Herbert = 0


def prenes_skore(ales, alesova, herbert):
    global Aleš, Alešová, Herbert
    Aleš = ales
    Alešová = alesova
    Herbert = herbert
    if Herbert >= 0:
        Herbert = 1
    else:
        Herbert = 0

    if Herbert == 1:
        print(
            "Paní Alešová říká: „To byl ale krásný večer. Myslím, že "
            "Herbert si ho určitě užil s námi.“"
        )
        print(
            "Aleš a paní Alešová si ještě vyšli na hezkou procházku "
            "a potom šli spát."
        )
        Alešová += 1
    else:
        print(
            "Paní Alešová říká: „Byl to celkem hezký večer, ale škoda, "
            "že si ho pan Herbert tolik neužil. Teď ale pojďme spát.“"
        )
