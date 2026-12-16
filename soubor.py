def main():
    Aleš = 0
    Alešová = 0
    Herbert = 0

    print(
        "Aleš jde nakupovat dárky a kupuje dárek pro paní Alešovou, "
        "která má ráda dinosaury, ale nechce to přiznat."
    )
    print("\nCo má Aleš koupit?")
    print("1) Dinosaura")
    print("2) Novou kabelku")

    while True:
        choice = input("Zadej 1 nebo 2: ").strip()
        if choice == "1":
            Alešová += 2
            print("\nPaní Alešová říká: „Překvapilo mě, jak jsi pozorný, Aleši!“")
            break
        if choice == "2":
            Alešová += 1
            print("\nPaní Alešová říká: „Děkuji!“")
            break
        print("To není platná možnost. Zadej 1 nebo 2.")

    print(
        "\nNa vánoce k panu Alešovi a paní Alešové přišel na návštěvu "
        "pan Herbert z Německa. Společně usedli k vánoční večeři a "
        "paní Alešová řekla Alešovi, aby zapnul hudbu."
    )
    print("\nCo má Aleš udělat?")
    print("1) Zapnout ČRO Sever, kde je pan Míra a hraje písničky na přání.")
    print("2) Pustit CD s koledami.")
    print("3) Říct, že nic hrát nebude a že má být na večeři klid.")

    while True:
        music_choice = input("Zadej 1, 2 nebo 3: ").strip()
        if music_choice == "1":
            Alešová -= 1
            Herbert += 2
            print(
                "\nPaní Alešová říká: „Co to zase Aleš pouští za hňupiny?“"
            )
            print("Herbert říká: „Pana Míru poslouchám denně! Jsem potěšen tvým vkusem, příště ti nechám něco zahrát.“")
            break
        if music_choice == "2":
            Alešová += 1
            Herbert += 1
            print(
                "\nAlešová i Herbert říkají: "
                "„To jsi pustil dobře, Aleši!“"
            )
            break
        if music_choice == "3":
            Alešová += 2
            Herbert -= 1
            print(
                "\nPaní Alešová má ráda klid a v duchu je za něj ráda, "
                "protože hudbu navrhla jen kvůli panu Herbertovi."
            )
            print("Herbert říká: „To je škoda, ale přežiju to.“")
            break
        print("To není platná možnost. Zadej 1, 2 nebo 3.")

    print(
        "\nVšichni dojedli a jdou si pustit televizi, kde ČT vyrobila "
        "novou pohádku. Pohádka skončila a jejich názory jsou celkem "
        "odlišné. Pan Herbert si myslí, že je pohádka úplná katastrofa "
        "a Českou televizi by zakázal. Paní Alešová ale říká, že to "
        "nebylo zas tak špatné, protože se jí líbil herec hlavní postavy."
    )
    print("\nJaký názor Aleš vyjádří?")
    print("1) Přiklonit se k panu Herbertovi.")
    print("2) Přiklonit se k paní Alešové.")
    print("3) Říct, že jsou oba mimo a pohádka byla velmi dobrá.")

    while True:
        opinion_choice = input("Zadej 1, 2 nebo 3: ").strip()
        if opinion_choice == "1":
            Alešová -= 1
            Herbert += 1
            print(
                "\nHerbert říká: „Vůbec nechápu, jak se na tom může "
                "paní Alešové něco líbit. Aleši, žiješ s divnou paní!“"
            )
            print("\nJak Aleš odpoví?")
            print("1) Říct, že paní Alešová je hrozná.")
            print(
                "2) Říct, že má paní Alešovou rád a Herbert ji nemá urážet."
            )

            while True:
                reply_choice = input("Zadej 1 nebo 2: ").strip()
                if reply_choice == "1":
                    Alešová -= 2
                    print("Aleš říká: „Paní Alešová je hrozná.“")
                    break
                if reply_choice == "2":
                    Herbert -= 1
                    Alešová += 2
                    print(
                        "Aleš říká: „Mám paní Alešovou rád. "
                        "Herberte, neurážej ji!“"
                    )
                    break
                print("To není platná možnost. Zadej 1 nebo 2.")
            break
        if opinion_choice == "2":
            Herbert -= 1
            Alešová += 1
            print("Herbert říká: „Nechápu váš vkus.“")
            print(
                "Paní Alešová říká: „Jsem ráda, že si to nemyslím sama.“"
            )
            break
        if opinion_choice == "3":
            Alešová -= 1
            Herbert -= 1
            print(
                "Alešová i Herbert říkají: "
                "„Aleši, ty jsi nějak mimo!“"
            )
            break
        print("To není platná možnost. Zadej 1, 2 nebo 3.")

    if Herbert >= 0:
        print(
            "Potom si společně pustili ještě pelíšky a to všchny uklidnilo. "
            "Pak Herbert odjel a manželé Alešovi zůstali doma sami."
        )
        Herbert += 1
        Alešová += 1
    else:
        print(
            "Po tom se Herbert, začínaje mít ochybnosti o svých přátelích, "
            "rozhodl odjet."
        )
        Herbert -= 1

    if Alešová >= 0:
        import stastna

        stastna.prenes_skore(Aleš, Alešová, Herbert)
    else:
        import nestastna

        nestastna.prenes_skore(Aleš, Alešová, Herbert)


if __name__ == "__main__":
    main()