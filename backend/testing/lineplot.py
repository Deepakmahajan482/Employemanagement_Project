import matplotlib.pyplot as plt

days = [1, 2, 3, 4, 5]
temperature = [30, 32, 31, 29, 33]
plt.plot(days,temperature)
plt.title("temperature vs days")
plt.xlabel("days")
plt.ylabel("temperature")
plt.show()