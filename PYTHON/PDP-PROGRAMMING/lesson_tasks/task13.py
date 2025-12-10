# lambda

sum = (lambda a, b: a + b)(12, 21)
print(sum)

# task 2
ls = [5, 7, 2, 9, 4]
# ls.sort(key = lambda x: x % 2 == 0)
ls_even = list(filter(lambda x: x % 2 == 0, ls))
print(ls_even)

# task 3

dictionary_ls = {
      'b': 5,
      'a': 2,
      'x': 9,
      'd': 14
}

sorted_dict = list(sorted(dictionary_ls.items(), key = lambda x: x[1]))
print(sorted_dict)


# task 4
square = lambda x: x * x
print(square(8))

# task5
ls_names = ['John', 'Alice', 'Bob', 'Charlie']
sorted_names = list(filter(lambda name: name[0].upper() == 'A', ls_names))
print(sorted_names)

# task 6
tax = lambda price: price * 0.1
print(tax(1500))


# task 7

names = ['Anna', 'Bob', 'Catherine', 'David']
uppered_names = list(map(lambda name: name.upper(), names))
print(uppered_names)

# task 8

add = lambda x, y: x + y
subtract = lambda x, y: x - y
multiply = lambda x, y: x * y
devide = lambda x, y: x / y
print(add(5, 3))
print(subtract(10, 4))
print(multiply(6, 7))
print(devide(20, 5))

# task 9
tp = 4, 6, 2, 4, 2, 6, 4, 8, 7, 5, 2, 31, 1
sorted_tp = tuple(sorted(tp, key = lambda x: x))
print(sorted_tp)

# task 10

extract_numbers_greater_than_50 = lambda numbers: list(filter(lambda x: x < 50, numbers))
print(extract_numbers_greater_than_50([1, 2, 3, 4, 52, 6, 7, 8, 9]))

# task 11

word = 'python'

checker = lambda string: True if word in string else False
print(checker('i love python programming'))
print(checker('i love java programming'))  

# task 12
celcius = [0, 10, 20, 30, 40, 50]
fahrenheit = list(map(lambda x: (x * 9/5) + 32, celcius))
print(fahrenheit)

# task 13
from functools import reduce
ls_words = ['apple', 'banana', 'cherries', 'date', 'fig', 'grape']
for word in ls_words:
    longest_word = reduce(lambda x, y: x if len(x) > len(y) else y, ls_words)
print(longest_word)