import numpy as np
from model import predict,neighbours,X_train,y_train
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/predict", methods=["POST"])
def predict_drawing():
    image = np.array(request.json["pixels"]).reshape(280, 280)
    rows, cols = np.where(image > 127)
    if len(rows) == 0:
        return jsonify(message="Draw something first")

    # 2. crop to just the digit
    digit = image[rows.min():rows.max()+1, cols.min():cols.max()+1]

    # 3. put it in the middle of a black square
    h, w = digit.shape
    new_w = max(1,min(20,round(32 * w / h)))
    ink = np.zeros((32,32))
    left = (32 - new_w) //2
    ink[:, left:left+new_w] = digit[np.ix_(np.arange(32) * h // 32,
                                           np.arange(new_w) * w // new_w)] > 127
    small = ink.reshape(8,4,8,4).sum(axis=(1,3))
    picture = small.reshape(64)
    nearest = neighbours(picture)          # positions of the 3 closest
    return jsonify(
        message=f"Prediction: {predict(picture)}. Votes from: {y_train[nearest].tolist()}",
        images=X_train[nearest].tolist())

if __name__ == "__main__":
    app.run(debug=True)