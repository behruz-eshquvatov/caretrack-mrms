# -------------- SETs --------------
# # Task 1
# s = {4, 6, 3, 4, 5}
# print(s)  # Output: {3, 4, 5, 6} - duplicates are removed, order is not guaranteed
# ------------------------------


# Task 2
set_variable = {'apple', 'banana', 'cherry'}
print(set_variable)  # Output: {'banana', 'cherry', 'apple'} - order is not guaranteed



# ------------------------------


set_variable.add('date')
print(set_variable)  # Output: {'banana', 'cherry', 'apple', 'date'}


# ------------------------------


set_variable.remove('banana')
print(set_variable)  # Output: {'cherry', 'apple', 'date'}
#  Raises KeyError if 'banana' is not found

# ------------------------------


set_variable.discard('fig')  # does not raise an error if 'fig' is not found
print(set_variable)  # Output: {'cherry', 'apple', 'date'}


# ------------------------------


set_variable.pop()  # removes and returns an arbitrary element
print(set_variable) # Output: set with one less element


# ------------------------------


print(len(set_variable))  # Output: number of elements in the set


# ------------------------------


s = {True, False, 1, 0, 1.0, 2, 2.0}
# True and 1 are considered the same, as are False and 0
# 2.0 is considered the same as 2
# 0.0 is considered the same as 0
print(s)  # Output: {False, True, 2} - True and 1 are considered the same, as are False and 0

# ------------------------------

# -------------- set() function --------------
# Task 3

list_with_duplicates = [1, 2, 2, 3, 4, 4, 5]
unique_set = set(list_with_duplicates)
print(unique_set)  # Output: {1, 2, 3, 4, 5} - duplicates are removed


# --------------- del keyword ---------------
# Task 4
fruits = ['apple', 'banana', 'cherry', 'date']
del fruits[2]  # removes 'cherry' at index 2

fruits = set(fruits)  # converting list to set to demonstrate del with set
del fruits   # deletes the entire set
# print(fruits)  # This will raise a NameError since 'fruits' is deleted


