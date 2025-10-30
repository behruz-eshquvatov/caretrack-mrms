vegetables = ['carrot', 'potato', 'tomato']
print(vegetables[1]) # potato
print(vegetables[-1]) # last item: tomato
print(vegetables[-2]) # last 2 item: tomato

print(len(vegetables)) # number of items in array & list

vegetables.remove('potato') # removes the item from list
del vegetables[1] # deletes the vegetable item in that index
vegetables.pop(1) # deletes the last element

vegetables.append('tomato') # add the last item [carrot, potato, tomato, tomato]
vegetables.insert(0, "apple") # at the index showed at first parameter  we will add am element showed in second parameter
print(vegetables)

