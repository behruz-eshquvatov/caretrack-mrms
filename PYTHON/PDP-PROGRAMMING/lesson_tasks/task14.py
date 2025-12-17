# MATH operators

# abs()=> absolute number, returns only positive number
temp = -7
print(abs(temp))

# Loans
my_cash = 50000
my_expendetures = 100000
loan = abs(my_cash-my_expendetures)
print(loan)

# round() => rounds the number.
import math
print(round(math.pi, 2))

#pow(x, y) => powers the x to y
n = 4
print(pow(n, 2)) # 16

square_side = 4
square_area = pow(square_side, 2)
print(square_area)

# max() => gets the heightest number from list, dictionary and betweeen numbers

ls_temp = [12, 31, 11, 1, -3, 6]
hottest_day = max(ls_temp)
coldest_day = max(ls_temp)
print(hottest_day)

# small letters are greater than capital letters
# they filter in alphabet order
print(min('a', 'ali'))

# password generator

import math
import string
import random

def password_generator(len = 8):
   letters = string.ascii_letters
   numbs = string.digits
   specials = '.)/"+_-=!@#$%^&*('
   all_chars = letters + numbs + specials
   password = ''
   for _ in range(len):
      password += random.choice(all_chars)
   return password
      

print(password_generator())