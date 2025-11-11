# -----------------------Dictionaries-----------------------
# Creating empty dictionary
empty_dict = {}
print("Empty Dictionary:", empty_dict)
# Output: Empty Dictionary: {}

# Adding new elements
empty_dict['name'] = 'Alice'
empty_dict['age'] = 30
print("After Adding Elements:", empty_dict)
# Output: After Adding Elements: {'name': 'Alice', 'age': 30}

# Updating existing elements
empty_dict['age'] = 31
empty_dict.update({'name': 'Bob'})
print("After Updating Elements:", empty_dict)
# Output: After Updating Elements: {'name': 'Bob', 'age': 31}

# Accessing elements
print("Name:", empty_dict['name'])  # Output: Name: Alice
print("Updated Age:", empty_dict.get('age'))  # Output: Updated Age: 31