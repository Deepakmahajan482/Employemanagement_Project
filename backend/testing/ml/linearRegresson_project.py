from sklearn.metrics import accuracy_score
import pandas as pd
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split

data = {
    'study_hours': [1,2,3,4,5,6,7,8,9,10],
    'pass': [0,0,0,0,1,1,1,1,1,1]
}

df=pd.DataFrame(data)
X=df[['study_hours']]
Y=df['pass']
X_train,X_test,y_train,y_test=train_test_split(X,Y,test_size=0.2,random_state=42)
model=LogisticRegression()
model.fit(X_train,y_train)
predictions=model.predict(X_test)
accuracy=accuracy_score(y_test,predictions)
print(f"---- accuracy : {accuracy} ------")