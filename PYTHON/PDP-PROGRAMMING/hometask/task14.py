# task 13

# number = int(input('Enter the number: '))

# i = 1
# while i<=10:
#    print(f'{number} * {i} = {number*i}')
#    i+=1
   
# task 14
# ls = ['Audi', 'Toyota', 'Mazda', "Volvo", 'Lada']

# the_longest_word = ls[1]
# i = 0
# the_longest = len(ls[1])
# while i < len(ls):
#    if the_longest < len(ls[i]):
#       the_longest_word = ls[i]
#    i+=1
# print(the_longest_word)


# task 15
ls = ['Audi', 'Toyota', 'Mazda', "Volvo", 'Lada']

for word in ls:
   if word[-1] == 'a':
      print(word, end=', ')
      
# task 16
all_words = []
seen_words = set([])

while True:
   enter_word = input('Enter the word: ')
   if enter_word.lower() == 'quit':
      break
   elif enter_word in seen_words:
      seen_words.add(enter_word)