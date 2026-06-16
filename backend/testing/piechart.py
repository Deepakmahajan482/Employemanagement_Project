import matplotlib.pyplot as plt
labels = ['Apple', 'Banana', 'Mango']
sizes = [40, 30, 30]

plt.pie(sizes,labels=labels,autopct="%1.1f%%")
plt.title("pie chart ")
plt.show()