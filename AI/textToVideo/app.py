import base

from flask import Flask, request, render_template
from flask_cors import CORS, cross_origin

app = Flask(__name__)
CORS(app, support_credentials=True)


@app.route('/')
def hello_world():
    return "Test"


@app.route('/welcome')
def welcome():
    return render_template("welcome.html")


@app.route('/uploadall', methods=['GET', 'POST'])
@cross_origin(supports_credentials=True)
def create():
    return base.handle_request(request)

@app.route('/track', methods=['GET', 'POST'])
@cross_origin(supports_credentials=True)
def track():
    return base.handle_trackrequest(request)

if __name__ == '__main__':
    app.run()
