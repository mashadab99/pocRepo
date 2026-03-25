import uuid
import os
from werkzeug.utils import secure_filename

output_folder = "output"

def getfilename(extension):
    filename = uuid.uuid4().hex+extension
    print("FILE Name :: "+filename)
    return filename

def getfilenamewithpath(extension):
    filename = os.path.join(
        output_folder, secure_filename(uuid.uuid4().hex+extension))
    print("FILE Name :: "+filename)
    return filename

def getfullpath(filename):
    return os.path.join(output_folder, secure_filename(filename))