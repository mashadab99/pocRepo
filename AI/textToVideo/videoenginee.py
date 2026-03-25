import utils
import uploader_client
from PIL import Image
from moviepy.editor import *
from moviepy.video.fx.fadein import fadein
from moviepy.video.fx.fadeout import fadeout


def generatevideo(images, soundtrack):
    outputfile = utils.getfilename(".mp4")

    clips = getclips(images)

    video_clip = concatenate_videoclips(clips, method='compose')

    audio_clip = AudioFileClip(utils.getfullpath(
        soundtrack)).fx(afx.audio_fadein, 1)
    print(audio_clip.duration)
    video_clip.audio = CompositeAudioClip([audio_clip])

    video_clip.write_videofile(
        utils.getfullpath(outputfile), fps=24, remove_temp=True, codec="libx264", audio_codec="aac")

    videourl ="a" #send_to_cloud(outputfile)
    return videourl


def getclips(imges):
    print(":::::::::Going To Save Images at Local::::::::::::::")
    clips = []
    start = 2
    length = 5
    step = 0
    for f in imges:
        print("Image file::"+utils.getfullpath(f.filename))
        f.save(utils.getfullpath(f.filename))
        add_logo(f)
        print(":::::::::Images saved at Local Succefully::::::::::::::::::")
        clip = ImageClip(utils.getfullpath(f.filename)).set_duration(start)
        #clip=clip.crossfadein(5)
        clip=clip.crossfadeout(5)
        """if step == 0:
            print("000000000000000000")
            clip=clip.crossfadeout(2)
            step = 1
        else:
            print("1111111111111111")
            clip=clip.crossfadein(180)
            step = 0"""

        clips.append(clip)
        print(":::::::::Added at clips succefully::::::::::::::::::")
        start = start + length

    return clips


def send_to_cloud(videofile):
    print("::::::::send_to_cloud:::::::::::"+videofile)

    with open(utils.getfullpath(videofile), "rb") as f:
        return uploader_client.upload(f, videofile)


def add_logo(userImg):
    #print("callled")
    Image1 = Image.open(userImg)
    logoimage = Image.open('1.png')
    Image1.paste(logoimage, (0, 0))
    Image1.save(utils.getfullpath(userImg.filename))
    #print("callled11111")
    return userImg
