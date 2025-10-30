# task 1
tp = 4, 6, 2, 8, 3, 1
# print(tp)
new_tp = list(tp)
new_tp.append(9)
tp = tuple(new_tp)
# print(tp)
new_tp.insert(5 , (15, 20, 25))
tp = tuple(new_tp)
new_tp.append(30)
tp = tuple(new_tp)
print(tp)


# task 2

tp_list = 10, 4, 7, 2, 9, 1, 5
# print(tp_list)
new_tp_list = list(tp_list)
new_tp_list.append(12)
new_tp_list.insert(3, 25)
new_tp_list.insert(3, 20)
new_tp_list.sort()
new_tp_list.pop(0)
new_tp_list.insert(0, 100)
tp_list = tuple(new_tp_list)
print(tp_list)