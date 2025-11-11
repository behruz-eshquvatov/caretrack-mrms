# ---------------- Sets ----------------
# Create a set named 'fruits' containing the following items: 'apple', 'banana', 'cherry', 'date', 'elderberry'.
fruits = {'apple', 'banana', 'cherry', 'date', 'elderberry'}

# remove 'date' from the set using the remove() and discard() methods.
# remove raises the KeyError if not found, while discard does error.
fruits.remove('date')
fruits.discard('fig')

fruits.difference({'banana', 'cherry'})
fruits.symmetric_difference({'banana', 'cherry'})
# Output: {'apple', 'elderberry'}
# difference() method is used to find the difference between two sets.
# The difference() method returns a set that contains the difference between two sets.
# difference()
# difference qaytarado birinchi setda mavjud bo'lgan lekin ikkinchisida bolmagan elementlarni.
# symmetric_difference() method islatiladi ikkita setda ham bir birida bolmagan elementlarno chirarish uchun.
# intersection() method ikkala setda ham bolgan elementlarni qaytaradi