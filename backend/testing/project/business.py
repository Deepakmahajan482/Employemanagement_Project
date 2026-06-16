import matplotlib.pyplot as plt
import numpy as np
import pandas as pd

df=pd.read_csv('Business_dataset.csv')


print("------- Total Sales ---------")
total_sales=df['Sales'].sum()
print(total_sales)

print("------- Total Sales by Category ---------")
total_sales_by_category=df.groupby('Product')['Sales'].sum()  
print(total_sales_by_category)
x=total_sales_by_category.index
y=total_sales_by_category.values
plt.bar(x,y)
plt.xlabel("Products ")
plt.ylabel("Sales")
plt.title("Bar chart of Products and Sales")
plt.show()

print("---------------- monthly trend---------------")
df["Date"] = pd.to_datetime(df["Date"])
df["Month"] = df["Date"].dt.month_name()
total_sales_by_month=df.groupby('Month')['Sales'].sum()
x=total_sales_by_month.index
y=total_sales_by_month.values
print(total_sales_by_month)
plt.plot(x,y)
plt.xlabel("Month")
plt.ylabel("Sales")
plt.show()

print("------- Regional Sales --------")
total_sales_by_region=df.groupby('Region')['Sales'].sum()
size=total_sales_by_region.values
labels=total_sales_by_region.index
plt.pie(size,labels=labels,autopct="%1.1f%%")
plt.title("Region Report")
plt.show()

print("----------- Top Selling Products ------------")
top_5_products = (
    df.groupby('Product')['Sales']
      .sum()
      .sort_values(ascending=False)
      .head(5)
)
print(top_5_products)