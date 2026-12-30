
import numpy as np
import model
from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

def to_picture(pixels):
    image = np.array(pixels).reshape(280, 280)
    rows, cols = np.where(image > 127)
    if len(rows) == 0:
        return None

    # crop to the digit
    digit = image[rows.min():rows.max()+1, cols.min():cols.max()+1]

    # resize: height 32, width at most 20, centred
    h, w = digit.shape
    new_w = max(1, min(20, round(32 * w / h)))
    ink = np.zeros((32, 32))
    left = (32 - new_w) // 2
    ink[:, left:left+new_w] = digit[np.ix_(np.arange(32) * h // 32,
                                           np.arange(new_w) * w // new_w)] > 127

    # count the ink in each 4x4 block
    return ink.reshape(8, 4, 8, 4).sum(axis=(1, 3)).reshape(64)

@app.route("/")
def home():
    return render_template("index.html")
@app.route("/predict", methods=["POST"])
def predict_drawing():
    picture = to_picture(request.json["pixels"])
    if picture is None:
        return jsonify(message="Draw something first")
    nearest = model.neighbours(picture)
    return jsonify(
        message=f"Prediction: {model.predict(picture)}. Votes from: {model.y_train[nearest].tolist()}",
        images=model.X_train[nearest].tolist())

@app.route("/teach", methods=["POST"])
def teach_drawing():
    picture = to_picture(request.json["pixels"])
    if picture is None:
        return jsonify(message="Draw something first")
    model.teach(picture, int(request.json["label"]))
    return jsonify(message="Saved!")

@app.route("/dashboard")
def dashboard():
    matrix = np.zeros((10, 10), dtype=int)
    for picture, actual in zip(model.X_test, model.y_test):
        guess = model.predict(picture)
        matrix[actual,guess] += 1            # real digit, guess

    correct = int(matrix.trace())          # sum of the diagonal
    total = len(model.y_test)
    return render_template("dashboard.html",
                           train=len(model.y_train),
                           taught=len(model.y_train) - 1500,
                           total=total, correct=correct,
                           accuracy=round(correct / total * 100, 2),
                           matrix=matrix.tolist())
if __name__ == "__main__":
    app.run(debug=True)