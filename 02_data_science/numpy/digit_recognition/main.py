from model import predict,X_test,y_test
import numpy as np

for k in [1,3,5]:
    predictions = []
    for p in X_test:
        result = predict(p,k)
        predictions.append(result)

    predictions = np.array(predictions)

    correct = predictions == y_test
    accuracy = correct.mean() * 100

    print(f"k = {k} Accuracy:{accuracy:.2f}%")

    print(f"Correct:{correct.sum()} out of {len(y_test)}")
