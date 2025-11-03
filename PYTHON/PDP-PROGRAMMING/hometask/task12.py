# # task 1
# a = int(input('Enter the number'))
# if a > 100:
#    print('BIG')
# else:
#    print('Number')

# # task 2
# age = int(input('Enter your age: '))
# if age > 18:
#    print('adult-osmir')
# else:
#    print('kichik-minor')

# # task 3:
# password = input('Enter the password:')
# if len(password) >= 8:
#    print('strong')
# else:
#    print('weak')

# # task 4
# devideble_5 = int(input('Enter the number:')) 
# if devideble_5 % 5 is 0: 
#    print('Devideble')
# else:
#    print('Not devideble')

# # task 5
# score = int(input('Enter the score:'))
# if score>=70:
#    print('Distinction')
# elif score >=55:
#    print('Merit')
# elif score >= 40:
#    print('Pass')
# else:
#    print('Fail')

# # task 6
# a = int(input('Enter the number: '))
# b = int(input('Enter the number: '))

# if a == b:
#    print('Equal')
# elif a>b:
#    print(f"{a} is greater")
# else:
#    print(f"{b} is greater")

# # task 7
# ism = input('Enter your name: ')
# if "b" in ism.lower():
#    print('Your name contain "b"')
# else:
#    print('Good Name')

# task 8
wanted_numb = 7
numb = int(input('Enter the number: '))

if numb == wanted_numb:
   print('Good job!')
elif numb > wanted_numb:
   print('404. a bit lower')
else:
   print('404. a bit higher')

# task 9
battery_power = int(input('Enter the percent of your smartphone: '))
if battery_power >= 90:
   print('Battery power is almost full')
elif battery_power >= 60:
   print('Good battery power')
elif battery_power >= 20:
   print('Average battery power')
else:
   print('no battery power')


# task 10
user_age = int(input('Enter the age of user: '))
chipta_olgan = True
otasi_bilan = True
if user_age > 18 and chipta_olgan:
   print('You can enter')
elif user_age < 18 and chipta_olgan and otasi_bilan:
   print('You can enter, but with parents')
else:
   print('Sorry, cant let you enter')
