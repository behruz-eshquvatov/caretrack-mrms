# task 1
# ls = [1, 3, 4, 5, 6, 7, 3, 89, 10]
# request = int(input("Enter a number to search in the list: "))
# found = False
# i = 0
# while i < len(ls):
#    if ls[i] == request:
#       found = True
#       print(f"Number {request} found at index {i}. So the answer is {found}.")
#       break
#    i += 1
   
# task 2

# for number in range(100, 1000):
#    sum = 0
#    yuzlik = number // 100
#    onlik = (number // 10) % 10
#    birlik = number % 10
#    sum = yuzlik + onlik + birlik
#    if sum > 5 and sum < 8:
#       print(number)
      
# for number in range(100, 1000):
#    sum = 0
#    for digit in str(number):
#       # print(digit)
#       sum += int(digit)
#    if 8 > sum > 5:
#       print(number)
#       pass

# task 3
# number = int(input("Enter a number: "))

# reversed_number = str(number)[::-1]
# if str(number) == reversed_number:
#    print(f"The number {number} is a palindrome.")
# else:
#    print(f"The number {number} is not a palindrome.")

# task 4
# count_of_inputs = int(input("How many numbers will you enter? "))
# i = 0
# sum = 0
# while i < count_of_inputs:
#    input_number = int(input("Enter a number: "))
#    sum += input_number
#    i += 1
# print("The total sum is:", sum)

# task 5
import random
count_of_random_numbers = int(input("How many random numbers to generate? "))
i = 0
ls = []
while i < count_of_random_numbers:
   random_number = random.randint(1, 100)
   list = ls.append(random_number)
   i += 1
   
print("Generated random numbers:", ls)
print("Maximum number:", max(ls))