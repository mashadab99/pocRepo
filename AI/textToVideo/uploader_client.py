import boto3
import os

from botocore.exceptions import NoCredentialsError
from dotenv import load_dotenv

load_dotenv()

ACCESS_KEY = os.environ.get("AWS_ACCESS_KEY")
SECRET_KEY = os.environ.get("AWS_SECRET_KEY")
BUCKET_NAME = os.environ.get("AWS_BUCKET_NAME")


def test():
    print("Hello")
    print(os.getenv('AWS_ACCESS_KEY'))
    print(ACCESS_KEY+"::"+SECRET_KEY+"::"+BUCKET_NAME)
    return


"""s3 = boto3.client('s3', aws_access_key_id=ACCESS_KEY,
                  aws_secret_access_key=SECRET_KEY)"""


def upload(f, mp3filename):
    s3 = boto3.client('s3', aws_access_key_id=ACCESS_KEY,
                      aws_secret_access_key=SECRET_KEY)
    try:
        # with open(file, "rb") as f:
        s3.upload_fileobj(f, BUCKET_NAME, mp3filename)
        print("Upload Successful")
        url = s3.generate_presigned_url(ClientMethod='get_object', Params={
                                        'Bucket': BUCKET_NAME, 'Key': mp3filename})
        print("Video uploaded URL")
        print(url)
        return cleanUrl(url)
    except FileNotFoundError:
        print("The file was not found")
        return "Error"
    except NoCredentialsError:
        print("Credentials not available")
        return "Error"


def cleanUrl(url):

    if "?" in url:
        return url.split("?")[0]

    return url
