# functions
# task 1

def greet(name):
   print(f'Hello, {name}')
   
greet('Sherali')

# task 2
def add_numbers(a, b):
   print(a+b)

add_numbers(12, 1)

#task 3
def is_positive(number):
   if number > 0:
      print(True)
   else:
      print(False)

is_positive(0)

# task 4
def square(a):
   print(f'S = {a * a}')
square(12)

# task 5
def is_vowel(letter):
   ls = ['a', 'e', 'i', 'o', 'o']
   if len(letter) == 1:
      for vowel in ls:
         if vowel == letter:
            print(True)
         else:
            print(False)

# task 6
def calculate_perimetre(a,b):
   print(f"P = {2*(a+b)}")
calculate_perimetre(12, 1)

# task 7
def calculate_area(a, b):
   print(f"S = {a*b}")
calculate_area(1,2)

# task 8
def is_even(a):
   if a % 2 == 0:
      print(True)
   else:
      print(False)

is_even(12)

# task 9
def find_max(a, b, c):
   ls = [a, b, c]
   print(max(ls))

find_max(1, 232, 3)

# task 10
def factorial(n):
   if n > 0:
      sum = 1
      for factorial in range(1, n+1):
         sum *= factorial
   print(sum)

factorial(5)

# task 11

def sum_of_squares(ls):
   sum = 0
   for i in ls:
      square = i * i
      sum += square
   print(sum)
sum_of_squares([2, 3])

# task 12
def average(ls):
   sum = 0
   for i in ls:
      sum += i
   print(sum//len(ls))

average([1,2,3])


# task 13
def sum_even_number(ls):
   sum = 0
   for i in ls:
      if i % 2 == 0:
         sum += i
   print(sum)
sum_even_number([1,2,3,4])
         