import random

random_number = random.randint(1, 20)
while True:
   guess_number = int(input('Guess the number between 1 and 20: '))
   if random_number == guess_number:
      print('Success')
      break
   else:
      if guess_number > random_number:
         print('high')
      elif guess_number < random_number:
         print('low')
   
print(random_number)