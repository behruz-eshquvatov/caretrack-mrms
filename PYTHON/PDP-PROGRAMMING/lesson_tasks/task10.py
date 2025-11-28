# i = 0
# while i < 10:
#    print(i)
#    if i == 5:
#       print('i is 5')
#       break
#    i+=1
   
# i = 0
# while i < 20:
#    if i % 2 == 0:
#       continue
#    else:
#       print('even')

# while True:
#    son = int(input('enter the number: '))
#    if(son > 0):
#       print(son)
#    else:
#       break
   
# for num in range(0, 100):
#    if (num == 0):
#       continue
#    elif num == 99:
#       break
#    else:
#       print(num)

# for num in range(1, 101):
#    if num % 13 == 0: 
#       break
#    else: 
#       print(num)

# ls_words = ['break', 'sx', 'assalom', 'stop', 'a']

# for word in ls_words:
#    if 'x' in word.lower():
#       continue
#    elif word.lower() == 'stop':
#       break
#    else:
#       print(word)

# while True:
#    matn = input('Enter the text: ')
#    if " " in matn:
      
# task 11
# while True:
#    req = int(input('Enter the number between 0 and 100: '))
#    if req > 100:
#       break
#    elif req < 0:
#       continue
#    else: 
#       print(req)

# task 12
# for n in range(0, 100):
#    if n % 2 == 0:
#       if n == 11:
#          continue
#       elif n == 33:
#          break
#       else: 
#          print(n)

# task 13
# for n in range(0, 101):
#    if n % 5 == 0 and n % 10 != 0:
#       continue
#    elif n == 75:
#       break
#    else:
#       print(n)

# task 14
# data = ['apple', '', 'banana', 'cherry', 'exit', 'date']
# for i in data:
#    if i == '':
#       continue
#    elif i == 'exit':
#       break
#    else: 
#       print(i)

# task 15
while True:
   password_req = input('Enter the password (Please more than 6): ')
   if password_req == 'quit':
      break
   elif len(password_req) < 6:
      continue
   else:
      print('successfully get it!')