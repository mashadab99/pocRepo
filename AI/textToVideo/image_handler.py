import os
import uploader_client

from werkzeug.utils import secure_filename

output_folder = "output"


def process_image(request):
    imges = request.files.getlist("files")
    saveimage_local(imges)
    return upload_cloud(imges)


def saveimage_local(imges):
    print(":::::::::Going To Save Images at Local::::::::::::::")

    for f in imges:
        f.save(os.path.join(output_folder, secure_filename(f.filename)))

    print(":::::::::Images saved at Local Succefully::::::::::::::::::")
    return "Ok"


def upload_cloud(localimges):
    images = []

    for f in localimges:
        print("::::::::send_to_cloud:::::::::::"+f.filename)

        images.append(uploader_client.upload(f, f.filename))

    return images


def get_cloud_image():
    images = [
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-712850.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-867452.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-752036.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-572487.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-114977.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-347143.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-206290.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-940301.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-266583.jpeg",
        "https://s3-ap-southeast-2.amazonaws.com/shotstack-assets/examples/images/pexels/pexels-photo-539432.jpeg"
    ]
    return images
