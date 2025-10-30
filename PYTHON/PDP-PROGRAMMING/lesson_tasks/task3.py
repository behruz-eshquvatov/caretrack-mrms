# task 1
numbers = [10, 20, 30, 40, 50]
numbers[0] = 100
numbers.append(60)
print(len(numbers))

# task 2
fruits = ['apple', 'banana', 'cherry']
fruits.append('orange')
fruits.append('kiwi')
fruits[1] = 'mango'
print(fruits.sort())

# task 3
students = ['Ali', 'Olim', 'Zarina', 'Jasur', 'Sabina']
print(students.index('Zarina'))
print(students[0], students[-1])

# task 4
my_tuple = 5, 10, 15, 20, 25
print(my_tuple[2])
print(len(my_tuple))

# task 5
my_tuple = 1, 2, 3
my_list = [1,2,3]
my_list.append(4)

# task 6
colors = "red", "green", "blue"
new_colors = list(colors)
new_colors.append('yellow')
colors = tuple(new_colors)
print(colors)

# task 7
numbers = [5, 10, 15, 20, 25]
numbers.append(30)
numbers.reverse()
print(numbers)
my_tuple = (10, 20, 30, 40)
n = list(my_tuple)
n.reverse()
print(tuple(n))

# task 8
num_list=[10, 20, 30, 40]
nym_tuple = (50, 60, 70, 80)
num_list.extend(nym_tuple)
print(num_list)
print(max(num_list))
print(min(num_list))

# task 9
nested_tuple = (1, 2, (3, 4, 5), 6, 7)
print(nested_tuple[2])
for x in nested_tuple:
    print(x)

# task 10
numbers = [2, 4, 6, 8, 10]
new_numbers = []
for x in numbers:
    new_numbers.append(x*2)

print(new_numbers)


# task 11
my_list = ['apple', 'banana', 'cherry', 'date', 'fig']
my_list.remove('cherry')
my_list.pop()
print(my_list)

# task 12
ages = [34, 23, 45, 27, 56, 18]
ages.sort()
print(ages)
ages.sort(reverse=True)
print(ages)

# task 13
numbers = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7]
set_numbs = set(numbers)
numbers = list(set_numbs)
print(numbers)

numbers = [1, 2, 2, 3, 4, 4, 5, 6, 6, 7]
new_numbers = []
for x in numbers:
    if new_numbers.count(x) == 0:
        new_numbers.append(x)
print(new_numbers)

# task 14
numbers = (10, 50, 25, 5, 100, 75)
katta, kichik = numbers[0], numbers[-1]

for x in numbers:
    if x > katta:
        katta = x
    if x < kichik:
        kichik = x

print(katta, kichik)

print(max(numbers), min(numbers))

# task 15
my_list = [10, 20, 30, 40, 50, 60]
result = []

for i in range(0, len(my_list), 2):
    result.append((my_list[i], my_list[i+1]))

print(result)

# task 16
alphabet = "a", "b", "c", "d", "e", "f", "g"
new_tuple = list(alphabet)
alphabet = tuple(new_tuple[0:3])
print(alphabet)

# task 17
names = ['John', 'Michael', 'Smith']

for name in names:
    print(f'{name} - talaba')

# task 18
temperatures = 22, 25, 28, 30, 27, 23
for temp in temperatures:
    print(f'{temp} harorat issiq')

# task 19
my_list = [1, 5, 'banana', 10, 'apple', 20]
sum = 0
for x in my_list:
    if type (x) == int:
        sum += x
print(sum)

# task 20
my_list = [10, 20, 30]
my_tuple = 40, 50, 60

my_tuple = list(my_tuple)
my_tuple[0], my_list[0] = my_list[0], my_tuple[0]
my_tuple = tuple(my_tuple)
print(my_tuple)
print(my_list)


x = my_list.pop(0)
y = list(my_tuple)
c = y.pop(0)
y.insert(0, x)
my_tuple = tuple(y)
my_list.insert(0, c)
print(my_list)
print(my_tuple)
