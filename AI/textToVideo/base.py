import os
import json
import voice_handler
import video_creator
import videoenginee

output_folder = "output"
if not os.path.exists(output_folder):
    os.makedirs(output_folder)


def handle_request(request):
    print("::::::::::::handle_request Method Called:::::::::::::::::")
    if request.method == 'POST':
        user_txt = request.form["userTxt"]
        print("User Input Text: \n"+user_txt)        
        #mp3file = voice_handler.process_audio(user_txt)
        mp3file="1.mp3"
        #images = image_handler.process_image(request)
        #response = create_video(images, mp3file)
        #return json.dumps(response, indent=4)
        imges = request.files.getlist("files")
        return videoenginee.generatevideo(imges, mp3file)


def create_video(images, soundfile):
    print("Creating Video")
    return video_creator.crete_video(images, soundfile)


def handle_trackrequest(request):
    print("::::::::::::handle_request Method Called:::::::::::::::::")
    if request.method == 'POST':
        user_txt = request.form["vid"]
        print("User Input Text: \n"+user_txt)
        response = video_creator.track(user_txt)
        return json.dumps(response, indent=4)
