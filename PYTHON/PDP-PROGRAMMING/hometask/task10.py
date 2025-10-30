loyiha_nomi = ''
admin = ''
talabalar = ['Anvar', 'Azizbek', 'Leyla', 'Alisher']
print(talabalar)
talabalar.append('Sardor')
talabalar.insert(1, 'Otabek')
talabalar.extend(['Malika', 'Gulinur'])
talabalar.remove('Leyla')
talabalar.pop()
print(talabalar)
del talabalar[0]
talabalar.sort()
print(talabalar)
talabalar.sort(reverse=True)
print(talabalar)
talabalar.clear()
print(len(talabalar))