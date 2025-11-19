import random

ls_questions = [
    {
        "question": 'Type of sport: ',
        "types": ["football", "box", "diving", 'basketball', "swimming"]
    },
    {
        "question": 'Uzbek signer name: ',
        "types": ["Sardor", "Ulug'bek", "Ozodbek", 'Otabek', "Alisher"]
    },
    {
        "question": 'Country name: ',
        "types": ["Japan", "Egipet", "Russia", 'Malaysia', "Australia"]
    },
]

random_dc = ls_questions[random.randint(0, len(ls_questions)-1)]
random_question = random_dc.get('question')
ls_random_answers = random_dc.get('types')
random_answer = str(ls_random_answers[random.randint(0, len(ls_random_answers)-1)]).lower()

unknown_answer = list(len(random_answer) * "*")
attempts = 5

while attempts > 0:
    print('Sizda beshta urinish bor.\nE`tibor bering javob ingliz tilida')
    print(f"{random_question}({len(random_answer)} harflar)")
    print("".join(unknown_answer))

    ask_question = input('Enter the letter: ').lower()

    if len(ask_question) != 1 or not ask_question.isalpha():
        print('\nIltimos bitta harf kiriting!\n')
        continue

    found = False
    i = 0
    for letter in random_answer:          # ← YOUR LOGIC
        if letter == ask_question:        # ← compare single letters
            unknown_answer[i] = ask_question
            found = True
        i += 1

    if found:
        print("Success!!!\n")
    else:
        attempts -= 1
        print(f"Wrong, try again! Qolgan urinishlar: {attempts}")

    if "*" not in unknown_answer:
        print("\nSUCCESS! Siz topdingiz!")
        print("Javob:", random_answer)
        break

if "*" in unknown_answer:
    print("\nAfsus... Urinishlar tugadi.")
    print("To'g'ri javob:", random_answer)
