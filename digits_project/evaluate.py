import numpy as np
import matplotlib.pyplot as plt
from model import predict, X_test, y_test

wrong = []

matrix = np.zeros((10, 10), dtype=int)   # 10x10 grid of zeros

for picture, actual in zip(X_test, y_test):
    guess = predict(picture)  
    if guess != actual:
        wrong.append((picture,actual,guess))           # uses k=3
    matrix[actual, guess] += 1           # add 1 in that box

for picture,actual,guess in wrong:
    plt.imshow(picture.reshape(8,8),cmap="gray_r")
    plt.title(f"Real:{actual} Guess: {guess}")
    plt.show()

print(matrix)