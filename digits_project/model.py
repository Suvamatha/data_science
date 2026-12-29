from sklearn.datasets import load_digits
import numpy as np

digits = load_digits()

x = digits.images.reshape(1797,64)
y = digits.target

rng = np.random.default_rng(42) #<-- this is random number generator(rng) and 42 is a seed which give the same outputs
order = rng.permutation(len(x))

train = order[:1500]
test = order[1500:]

X_train, y_train = x[train], y[train]
X_test ,y_test = x[test], y[test]

def predict(picture,k=3):
    distances = ((X_train - picture) **2).sum(axis = 1)
    nearest = np.argsort(distances)[:k]
    votes = np.bincount(y_train[nearest],minlength=10)
    return np.argmax(votes)

def neighbours(picture,k=3):
    distances = ((X_train - picture) ** 2).sum(axis= 1)
    return np.argsort(distances)[:k]


