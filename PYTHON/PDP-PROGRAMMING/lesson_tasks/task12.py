# lambda in python
square = lambda x: x*x
print(square(5)) # Output: 25

# lambda with if else
is_even = lambda x: 'even' if x > 0 else 'odd'
print(is_even(4)) # Output: even

is_positive = lambda x: 'positive' if x > 0 else "negative" if x < 0 else "zero"
print(is_positive(-3)) # Output: negative
is_positive = lambda x: 'positive' if x > 0 else ('negative' if x < 0 else 'zero')
print(is_positive(0)) # Output: zero

# lambda in advanced way
numbers = [1, 2, 3, 4, 5]
squared_numbers = list(map(lambda x: x*x, numbers))
print(squared_numbers) # Output: [1, 4, 9, 16, 25]

ages = [5, 12, 17, 18, 24, 32]
adult_ages = list(filter(lambda x: x >= 18, ages))

words = ["apple", "banana", "cherry", "date"]
words.sort(key = lambda s: len(s))
words.sort(key = lambda s: s[-1])
print(words)



from functools import reduce
numbers = [1, 2, 3, 4, 5]
product = reduce(lambda x, y: x + y, numbers)
res = reduce(lambda x, y: x if x > y else y, numbers)