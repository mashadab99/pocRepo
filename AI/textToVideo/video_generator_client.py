import shotstack_sdk as shotstack
import os

from shotstack_sdk.model.soundtrack import Soundtrack
from shotstack_sdk.model.image_asset import ImageAsset
from shotstack_sdk.api import edit_api
from shotstack_sdk.model.clip import Clip
from shotstack_sdk.model.track import Track
from shotstack_sdk.model.timeline import Timeline
from shotstack_sdk.model.output import Output
from shotstack_sdk.model.edit import Edit

from dotenv import load_dotenv

load_dotenv()

host = os.environ.get("SHOTSTACK_HOST")
configuration = shotstack.Configuration(host=host)
configuration.api_key['DeveloperKey'] = os.environ.get('SHOTSTACK_KEY')


def createvideo(images, sound):
    with shotstack.ApiClient(configuration) as api_client:

        api_instance = edit_api.EditApi(api_client)

        soundtrack = Soundtrack(src=sound, effect="fadeInFadeOut", volume=1.0,)

        track = createtrack(images)

        timeline = Timeline(background="#000000",
                            soundtrack=soundtrack, tracks=[track])

        output = Output(format="mp4", resolution="sd", fps=30.0)

        edit = Edit(timeline=timeline, output=output)

        return create(api_instance, edit)


def createtrack(images):
    clips = []
    start = 0.0
    length = 1.5
    for image in images:
        imageAsset = ImageAsset(src=image)

        clip = Clip(asset=imageAsset, start=start,
                    length=length, effect="zoomIn")

        start = start + length
        clips.append(clip)

    return Track(clips=clips)


def create(api_instance, edit):
    response = {}
    response["STATUS"] = "SUCCESS"
    try:
        api_response = api_instance.post_render(edit)
        message = api_response['response']['message']
        id = api_response['response']['id']
        print(f"{message}\n")
        print(">> Now check the progress of your render by running:")
        print(f">> python examples/status.py {id}")
        response["id"] = id
        response["message"] = message
    except Exception as e:
        response["STATUS"] = "FAIL"
        print(f"Unable to resolve API call: {e}")

    return response


def getvideo(id):
    response = {}
    response["STATUS"] = "SUCCESS"
    with shotstack.ApiClient(configuration) as api_client:
        api_instance = edit_api.EditApi(api_client)
        try:
            print("::::::::getvideo method called:::::::::::::::::")
            api_response = api_instance.get_render(id, data=False, merged=True)
            status = api_response['response']['status']
            print('Status: ' + status.upper() + '\n')
            if status == "done":
                url = api_response['response']['url']
                response["url"] = url
                print(f">> Asset URL: {url}")
            elif status == 'failed':
                response["STATUS"] = "FAIL"
                print(
                    ">> Something went wrong, rendering has terminated and will not continue.")
            else:
                response["STATUS"] = "FAIL"
                print(
                    ">> Rendering in progress, please try again shortly.\n>> Note: Rendering may take up to 1 minute to complete.")
        except Exception as e:
            response["STATUS"] = "FAIL"
            print(f"Unable to resolve API call: {e}")

    return response
