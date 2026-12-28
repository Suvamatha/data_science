from sklearn.datasets import load_digits
import numpy as np

digits = load_digits()
x = digits.images.reshape(1797,64)
y = digits.target

rng = np.random.default_rng(42) #<-- this is random number generator(rng) and 42 is a seed which give the same outputs
# print(rng.integers(1,100))
order = rng.permutation(len(x))
print(np.arange(len(x)))
print(order)

train = order[:1500]
test = order[1500:]

X_train, y_train = x[train], y[train]
X_test ,y_test = x[test], y[test]

print(X_train.shape)
print(X_test.shape)

new = X_test[0]

diff = X_train - new
distance = (diff ** 2).sum(axis = 1)

nearest = np.argmin(distance)

print("Guess:", y_train[nearest])
print("Answer: ",y_test[0])

k = 3
order_near = np.argsort(distance)
neighnours = y_train[order_near[:k]]

votes = np.bincount(neighnours, minlength=10)
guess = np.argmax(votes)

print("Neighbours:",neighnours)
print("Votes",votes)
print("Guess:",guess)
print("Answer",y_test[0])


def predict(picture,k=3):
    distances = ((X_train - picture) **2).sum(axis = 1)
    nearest = np.argsort(distances)[:k]
    votes = np.bincount(y_train[nearest],minlength=10)
    return np.argmax(votes)

# predictions = np.array([predict(p) for p in X_test])

predictions = []
for p in X_test:
    result = predict(p)
    predictions.append(result)

predictions = np.array(predictions)

correct = predictions == y_test
accuracy = correct.mean() * 100

print(f"Correct:{correct.sum()} out of {len(y_test)}")
print(f"Accuracy:{accuracy:.2f}%")
