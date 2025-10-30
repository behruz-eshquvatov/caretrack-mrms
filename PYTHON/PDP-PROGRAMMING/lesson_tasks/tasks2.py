#1
fruits = ('apple', 'banana', 'cherry','orange')
print(fruits[0])
print(fruits[-1])
print(fruits[2])

# 2

numbers = (1,2,3,4,5, 2, 2, 5, 6)
print(numbers.count(2))
print(numbers.index(5))

# 3
colors = ('red', 'green', 'blue')
new = list(colors)
new.append('yellow')
tuple(new)
print(new)

# 4
letters = ('a', 'b', 'c')
new23 = list(letters)
new23.sort(reverse=True)
print(tuple(new23))

# 5
nested_tuple = (1, 2, 3, (4, 5, 6), 7)
new_nested_tuple = tuple(nested_tuple[3])
print(new_nested_tuple[1])
print(nested_tuple[3][1])

for number in nested_tuple:
    # print(type(number), number)
    if type(number) is tuple:
        for item in number:
            print(item, end=', ')
    else:
        print(number, end=', ')

# 6
n = (10, 20, 30, 40, 50)
new_n =list(n)
new_n.append(60)
print(tuple(new_n))

# 7
t1 = (10, 20, 30, 40, 50)
t2 = (60, 70, 80, 90)
t3 =list(t1)+list(t2)
print(tuple(t3))
