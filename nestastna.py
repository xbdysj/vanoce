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
            "Paní Alešová říká: „Jsem ráda, že jste si to užili spolu "
            "užili večer! To, že jsem si ho neužla já vám asi nevadí. "
            "Za trest teď jdeme spát.“"
        )
    else:
        print(
            "Paní Alešová říká: „Doufám že jsi na sebe hrdý. Dokázal jsi "
            "popudit mně i pana Herberta zároveň. Teď jdeme za trest spát.“"
        )
