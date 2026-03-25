import uuid
import os
import uploader_client

from elevenlabs import *
from werkzeug.utils import secure_filename
from dotenv import load_dotenv

load_dotenv()

set_api_key(os.environ.get("ELEVEN_LABS_API_KEY"))

output_folder = "output"


def process_audio(audio_text):

    print(":::::::::Going to generate audio:::::::::::::::::")
    audio = generate_audioViaText(audio_text)
    print(":::::::::Audio Generate Successfully:::::::::::::::::")
    play_localaudio(audio)

    mp3filename = getfilename()

    save_tolocal(audio, mp3filename)
    # return send_to_cloud(mp3filename)
    return mp3filename


def generate_audioViaText(audio_text):
    available_voices = voices()
    audio = generate(text=audio_text, voice=available_voices[0])
    return audio


def getfilename():
    filename = uuid.uuid4().hex+".mp3"
    print("MP3 FILE :: "+filename)
    return filename


def save_tolocal(audio, name):
    print("::::::::Going to save audio at locally:::::::::::")
    filename = os.path.join(
        output_folder, secure_filename(name))

    save(audio, filename)

    print("::::::::Saved successfully:::::::::::")
    return


def play_localaudio(audio):
    play(audio)
    return


def send_to_cloud(mp3filename):
    print("::::::::send_to_cloud:::::::::::"+mp3filename)
    file_dir = os.path.dirname(os.path.realpath(mp3filename))
    file_name = os.path.join(file_dir, output_folder, mp3filename)

    print(file_name)

    with open(file_name, "rb") as f:
        return uploader_client.upload(f, mp3filename)
