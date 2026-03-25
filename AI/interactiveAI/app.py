import transcribe
import os
import pydub

from flask import Flask, request, render_template
from werkzeug.utils import secure_filename
from flask_cors import CORS, cross_origin


app = Flask(__name__)
CORS(app, support_credentials=True)

@app.route('/')
def hello_world():
   return "Test"

@app.route('/welcome')
def welcome():
   return render_template("welcome.html")

@app.route('/uploader', methods = ['GET', 'POST'])
def upload_file():
   if request.method == 'POST':
      f = request.files['file']
      f.save(secure_filename(f.filename))
      return transcribe.generate_text(f.filename)
      
    #return 'file uploaded successfully'

@app.route('/uploadsound', methods = ['GET', 'POST'])
@cross_origin(supports_credentials=True)
def upload_soundfile():
   if request.method == 'POST':
      f = request.files['audio_data']
      f.save(secure_filename(f.filename))
      
      return upload_helper(f)

def upload_helper(data):
   mp3_file = os.path.splitext(data.filename)[0] + '.mp3'
   print(mp3_file)
   sound = pydub.AudioSegment.from_wav(data.filename)
   sound.export(mp3_file, format="mp3")
   os.remove(data.filename)
   return transcribe.generate_text(mp3_file)

if __name__ == '__main__':
   app.run()