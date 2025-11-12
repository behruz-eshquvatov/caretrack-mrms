# ----------------------------------------------
                  #   Task 1
# ----------------------------------------------

# number = input("Enter a number: ")

# i=0
# count=0
# while i < len(number):
#    i += 1
#    count += 1
# print("The count is:", count)

# ----------------------------------------------
                  #   Task 2
# ----------------------------------------------


# sum = 0
# while True:
#    number = int(input("Enter a number: "))
#    if number > 0:
#       sum += number
#       print(sum)
#       # break
#    else:
#       if number == 0:
#          print(sum)
#          break
#       else:
#          print("Invalid input")
#          continue

# ----------------------------------------------
                  #   Task 3
# ----------------------------------------------
# numbers = input("Enter numbers separated by comma: ")
# numbers_list = numbers.split(",")
# sum = 0
# i = 0
# while i < len(numbers_list):
#    sum += int(numbers_list[i])
#    i += 1
# print("The sum is:", sum)


# ----------------------------------------------
                  #   Task 4
# ----------------------------------------------
# A = int(input("Enter the first number (A): "))
# B = int(input("Enter the second number (B): "))
# sum = 0
# while A <= B:
#    sum += A
#    print(sum)
#    A+=1
# else:
#    print("Finished printing numbers from A to B.")

# ----------------------------------------------
                  #   Task 5 
# ----------------------------------------------
x = [1, 2, 3, 4, 5, 12, 4, 7, 9]

i = 0
largest_number = x[0]
while i < len(x):
   if x[i] > largest_number:
      largest_number = x[i]
   i+=1
print("The largest number is:", largest_number)
print("Its index is:", x.index(largest_number))