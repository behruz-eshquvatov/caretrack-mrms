# task 1 

vowels = ['a', 'e', 'i', 'o', 'u']
def count_vowels(word: str):
    result = []
    word = word.lower()

    for v in vowels:
        count = word.count(v)
        if count > 0:
            result.append({'l': v, 'c': count})

    return result

print(count_vowels('Beautiful day'))