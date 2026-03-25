import requests
import video_generator_client


def crete_video(cloudimages, soundfile):
    print(":::::::::::Video creation Step 1:::::::::::::::::")
    images = getFinalImage(cloudimages)
    print("Sound File:::"+soundfile)
    return video_generator_client.createvideo(images, soundfile)


def getFinalImage(images):
    fimages = []
    for image in images:
        print(image)
        if isvalid(image):
            fimages.append(image)
    return fimages


def isvalid(url):
    try:
        get = requests.get(url)
        if get.status_code == 200:
            return True
        else:
            return False

    except requests.exceptions.RequestException as e:
        print(e)


def track(vid):
    return video_generator_client.getvideo(vid)
