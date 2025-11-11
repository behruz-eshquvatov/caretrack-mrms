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


# ---------------difference method---------------

# Task 5
set_a = {1, 2, 3, 4, 5}
set_b = {4, 5, 6, 7, 8}
difference_set = set_a.difference(set_b)
print(difference_set)  # Output: {1, 2, 3} - elements in set_a not in set_b
print(set_a - set_b)  # Output: {1, 2, 3} - using '-' operator for difference


set1 = [1, 2, 3, 4, 5]
set2 = [3, 4, 5, 6, 7, 8]

set3 = set(set1) - set(set2)
print(set3)  # Output: {1, 2} - elements in set1 not in set2

# ---------------symmetric_difference method---------------
# Task 6
set_c = {1, 2, 3, 4}
set_d = {3, 4, 5, 6}
symmetric_diff_set = set_c.symmetric_difference(set_d)
print(symmetric_diff_set)  # Output: {1, 2, 5, 6} - elements in either set_c or set_d but not in both
print(set_c ^ set_d)  # Output: {1, 2, 5, 6} - using '^' operator for symmetric difference

# ---------------intersection method---------------   
# Task 7
set_e = {1, 2, 3, 4}
set_f = {3, 4, 5, 6}
intersection_set = set_e.intersection(set_f)
print(intersection_set)  # Output: {3, 4} - elements common to both set_e and set_f
print(set_e & set_f)  # Output: {3, 4} - using '&' operator for intersection

# ---------------union method---------------
# Task 8
set_g = {1, 2, 3}
set_h = {3, 4, 5}
union_set = set_g.union(set_h)
print(union_set)  # Output: {1, 2, 3, 4, 5} - all unique elements from both sets
print(set_g | set_h)  # Output: {1, 2, 3, 4, 5} - using '|' operator for union

A = {1, 2, 3, 4, 5}
B = {3, 4, 5, 6, 7}
print(A.union(B))  # Output: {1, 2, 3, 4, 5, 6, 7}
C = A | B
print(C)  # Output: {1, 2, 3, 4, 5, 6, 7}