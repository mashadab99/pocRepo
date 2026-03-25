import csv
import time


import discord
from discord.ext import commands
import requests
from dotenv import load_dotenv
from PIL import Image
import os

discord_token = "MTEzNTA3OTUwMzg4Mjg4NzI4MA.GTHnXe.pjmO58e6srqtNV6GClpYVVcSAkTa0kcTiwQdJ4"

load_dotenv()
client = commands.Bot(command_prefix="*", intents=discord.Intents.all())
directory = os.getcwd()
print(directory)

def upload_data(prompt,img):
    output_folder = "output"
    
    print("::::::::::::Data Upload Start:::::::::::::::")
    try:
        uploadImg=f'{directory}/{output_folder}/{img}'
        print(uploadImg)
        print(prompt)        
        url = 'https://document-upload.turbineproject.in/document-upload-core/v1/upload/textImage/backup'
        myobj = {'textPrompt': prompt}
        files = {'file': open(f'{directory}/{output_folder}/{img}', 'rb')}
        print("-------------------")
        print(myobj)
        headers = {"Content-Type": "multipart/form-data; boundary=ebf9f03029db4c2799ae16b5428b06bd"}
        x = requests.post(url, headers=headers,files=files, data=myobj)
        print(x)
    except:
        print("::::::ERROR::::::")


def generate_csv(prompt, img):
    output_folder = "output"
    csv_filename = "image_records.csv"    
    with open(f"{directory}/{output_folder}/{csv_filename}", 'a') as csvfile:
        # creating a csv writer object
        csvwriter = csv.writer(csvfile)        

        # writing the data rows
        csvwriter.writerow([prompt, img])

        #Uploading File
        upload_data(prompt,img)


def split_image(image_file):
    with Image.open(image_file) as im:
        # Get the width and height of the original image
        width, height = im.size
        # Calculate the middle points along the horizontal and vertical axes
        mid_x = width // 2
        mid_y = height // 2
        # Split the image into four equal parts
        top_left = im.crop((0, 0, mid_x, mid_y))
        top_right = im.crop((mid_x, 0, width, mid_y))
        bottom_left = im.crop((0, mid_y, mid_x, height))
        bottom_right = im.crop((mid_x, mid_y, width, height))
        return top_left, top_right, bottom_left, bottom_right


async def download_image(url, filename, prompt):
    response = requests.get(url)
    if response.status_code == 200:

        # Define the input and output folder paths
        input_folder = "input"
        output_folder = "output"

        # Check if the output folder exists, and create it if necessary
        if not os.path.exists(output_folder):
            os.makedirs(output_folder)

        # Check if the input folder exists, and create it if necessary
        if not os.path.exists(input_folder):
            os.makedirs(input_folder)
        with open(f"{directory}/{input_folder}/{filename}", "wb") as f:
            f.write(response.content)
        print(f"Image downloaded: {filename}")
        input_file = os.path.join(input_folder, filename)

        if "UPSCALED_" not in filename:
            file_prefix = os.path.splitext(filename)[0]
            # Split the image
            top_left, top_right, bottom_left, bottom_right = split_image(input_file)
            # Save the output images with dynamic names in the output folder
            top_left.save(os.path.join(output_folder, file_prefix + "_top_left.jpg"))
            top_right.save(os.path.join(output_folder, file_prefix + "_top_right.jpg"))
            bottom_left.save(os.path.join(output_folder, file_prefix + "_bottom_left.jpg"))
            bottom_right.save(os.path.join(output_folder, file_prefix + "_bottom_right.jpg"))
            generate_csv(prompt, file_prefix + "_top_left.jpg")
            generate_csv(prompt, file_prefix + "_top_right.jpg")
            generate_csv(prompt, file_prefix + "_bottom_left.jpg")
            generate_csv(prompt, file_prefix + "_bottom_right.jpg")
        else:
            os.rename(f"{directory}/{input_folder}/{filename}", f"{directory}/{output_folder}/{filename}")
            generate_csv(prompt, filename)
        # Delete the input file
        os.remove(f"{directory}/{input_folder}/{filename}")


@client.event
async def on_ready():
    print("Bot connected")


@client.event
async def on_message(message):
    print(message.content)
    for attachment in message.attachments:
        if "Upscaled by" in message.content:
            file_prefix = 'UPSCALED_'
        else:
            file_prefix = ''
        if attachment.filename.lower().endswith((".png", ".jpg", ".jpeg", ".gif")):
            await download_image(attachment.url, f"{file_prefix}{attachment.filename}", message.content)

    # use Discord message to download images from a channel history, example: "history:50"
    if message.content.startswith("history:"):
        download_qty = int(message.content.split(":")[1])
        channel = message.channel
        async for msg in channel.history(limit=download_qty):
            for attachment in msg.attachments:
                if "Upscaled by" in message.content:
                    file_prefix = 'UPSCALED_'
                else:
                    file_prefix = ''
                if attachment.filename.lower().endswith((".png", ".jpg", ".jpeg", ".gif")):
                    try:
                        await download_image(attachment.url, f"{file_prefix}{attachment.filename}", msg.content)
                    except:
                        time.sleep(10)
                        continue
    else:
        channel = message.channel
        async for msg in channel.history(limit=5):
            inputpromp=msg.content
            if inputpromp == None:
                inputpromp="Default"
            
            print("######################")
            print(inputpromp)
            print("------------------------")
            for attachment in msg.attachments:
                if "Upscaled by" in message.content:
                    file_prefix = 'UPSCALED_'
                else:
                    file_prefix = ''
                if attachment.filename.lower().endswith((".png", ".jpg", ".jpeg", ".gif")):
                    try:
                        await download_image(attachment.url, f"{file_prefix}{attachment.filename}", inputpromp)
                    except:
                        time.sleep(10)
                        continue



client.run(discord_token)
